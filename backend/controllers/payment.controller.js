import Stripe from "stripe";
import Order from "../models/order.model.js";
import Coupon from "../models/coupon.model.js";
import Product from "../models/product.model.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ error: "User authentication required." });
    }

    const { products, couponCode, shippingAddress, phoneNumber } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ error: "No products in cart" });
    }
    if (!shippingAddress || !phoneNumber) {
      return res.status(400).json({ error: "Shipping details are required" });
    }

    let totalAmount = 0;

    const lineItems = products.map((item) => {
      const quantity = item.quantity || 1;
      const price = item.price || (item.product && item.product.price) || 0;
      const amount = Math.round(price * 100);
      totalAmount += amount * quantity;

      return {
        price_data: {
          currency: "inr",
          product_data: {
            name:
              item.name ||
              (item.product && item.product.name) ||
              "Premium Shoe",
            images: item.image ? [item.image] : [],
          },
          unit_amount: amount <= 0 ? 50000 : amount,
        },
        quantity,
      };
    });

    if (couponCode) {
      try {
        const coupon = await Coupon.findOne({
          code: couponCode,
          userId: req.user._id,
          isActive: true,
        });
        if (coupon && coupon.discountPercentage) {
          totalAmount -= Math.round(
            totalAmount * (coupon.discountPercentage / 100),
          );
        }
      } catch (couponError) {
        console.warn("Coupon lookup failed smoothly:", couponError.message);
      }
    }

    // ✅ FIXED: Pass all essential presentation fields directly inside the metadata array
    const productsForMetadata = products.map((item) => ({
      _id: (
        item.product?._id ||
        item.product ||
        item.productId ||
        item._id ||
        ""
      ).toString(),
      name: item.name || (item.product && item.product.name) || "Product Item",
      image: item.image || (item.product && item.product.image) || "",
      price: item.price || (item.product && item.product.price) || 0,
      quantity: item.quantity || 1,
      selectedSize: item.selectedSize || "N/A",
    }));

    // Split items if metadata string gets close to Stripe's 500 character limits
    const metadataProducts = JSON.stringify(productsForMetadata);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/purchase-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/cart`,
      metadata: {
        userId: req.user._id.toString(),
        shippingAddress: shippingAddress.substring(0, 450),
        phoneNumber: phoneNumber.substring(0, 50),
        products:
          metadataProducts.length > 450
            ? JSON.stringify(
                productsForMetadata.map((p) => ({
                  _id: p._id,
                  quantity: p.quantity,
                  selectedSize: p.selectedSize,
                })),
              )
            : metadataProducts,
      },
    });

    res.status(200).json({ id: session.id, totalAmount: totalAmount / 100 });
  } catch (error) {
    console.error("Critical error in createCheckoutSession:", error);
    res
      .status(500)
      .json({
        message: "Internal server error occurred.",
        error: error.message,
      });
  }
};

export const checkoutSuccess = async (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) {
      return res.status(400).json({ message: "Session ID is required" });
    }

    let session;
    try {
      session = await stripe.checkout.sessions.retrieve(sessionId);
    } catch (stripeError) {
      console.error("Stripe verification failed:", stripeError);
      return res
        .status(400)
        .json({ message: "Invalid session lookup on Stripe framework." });
    }

    if (session.payment_status !== "paid") {
      return res
        .status(400)
        .json({ message: "Payment transaction incomplete." });
    }

    const existingOrder = await Order.findOne({ stripeSessionId: sessionId });
    if (existingOrder) {
      return res.status(200).json({
        success: true,
        message: "Order already processed.",
        orderId: existingOrder._id,
      });
    }

    let minimizedProducts = [];
    try {
      minimizedProducts = JSON.parse(session.metadata.products);
    } catch (parseError) {
      console.warn(
        "Could not deserialize metadata products cleanly:",
        parseError,
      );
    }

    // ✅ FIXED: Read properties cleanly from metadata snapshot or run a fallback DB search
    const productIds = minimizedProducts.map((p) => p._id).filter(Boolean);
    let enrichedProducts = [];

    // Attempt to verify via database query as an explicit fallback measure
    let dbProducts = [];
    try {
      if (productIds.length > 0) {
        dbProducts = await Product.find({ _id: { $in: productIds } });
      }
    } catch (err) {
      console.warn("Fallback DB product fetch failed:", err.message);
    }

    const productMap = dbProducts.reduce((acc, curr) => {
      acc[curr._id.toString()] = curr;
      return acc;
    }, {});

    enrichedProducts = minimizedProducts.map((p) => {
      const matchedDbProduct = productMap[p._id];
      return {
        product: p._id || null,
        name:
          p.name || (matchedDbProduct ? matchedDbProduct.name : "Product Item"),
        image: p.image || (matchedDbProduct ? matchedDbProduct.image : ""),
        price: p.price || (matchedDbProduct ? matchedDbProduct.price : 0),
        quantity: p.quantity || 1,
        selectedSize: p.selectedSize || "N/A",
      };
    });

    const newOrder = new Order({
      user: session.metadata.userId,
      products: enrichedProducts,
      totalAmount: (session.amount_total || 0) / 100,
      stripeSessionId: sessionId,
      shippingAddress: session.metadata.shippingAddress || "",
      phoneNumber: session.metadata.phoneNumber || "",
      status: "Processing",
    });

    await newOrder.save();
    res.status(200).json({
      success: true,
      message: "Order created successfully",
      orderId: newOrder._id,
    });
  } catch (error) {
    console.error("Error processing checkout success:", error);
    res
      .status(500)
      .json({
        message: "Server error processing success page.",
        error: error.message,
      });
  }
};

export const fixOldOrders = async (req, res) => {
  try {
    const orders = await Order.find({});
    let fixedCount = 0;

    for (const order of orders) {
      let needsUpdate = false;
      for (let i = 0; i < order.products.length; i++) {
        const item = order.products[i];
        if (
          !item.name ||
          item.name === "Product Item" ||
          !item.price ||
          item.price === 0
        ) {
          // Attempting to match on any valid ID pattern present
          const lookupId = item.product || item._id;
          if (lookupId) {
            const product = await Product.findById(lookupId);
            if (product) {
              order.products[i].name = product.name;
              order.products[i].image = product.image || "";
              order.products[i].price = product.price;
              needsUpdate = true;
            }
          }
        }
      }
      if (needsUpdate) {
        await order.save();
        fixedCount++;
      }
    }
    res.status(200).json({ success: true, fixedCount });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server error backfilling.", error: error.message });
  }
};
