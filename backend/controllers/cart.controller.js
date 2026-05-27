import Product from "../models/product.model.js";

export const getCartProducts = async (req, res) => {
  try {
    // 🛡️ Filter out any malformed or null items before mapping to avoid mapping crashes
    const validCartItems = req.user.cartItems.filter(
      (item) => item && item.product,
    );

    const productIds = validCartItems.map((item) => item.product);
    const products = await Product.find({ _id: { $in: productIds } });

    // Build hydrated objects combining Product details with the specific array variation
    const cartItems = validCartItems.map((item) => {
      const productDetail = products.find(
        (p) => p._id.toString() === item.product.toString(),
      );

      return {
        ...productDetail?.toJSON(),
        _id: item._id, // Unique nested row ID used as frontend component keys
        productId: item.product,
        quantity: item.quantity,
        selectedSize: item.selectedSize || "",
      };
    });

    res.json(cartItems);
  } catch (error) {
    console.error("Error in getCartProducts controller:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { productId, selectedSize } = req.body;
    const user = req.user;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    // 🛡️ Added optional chaining to shield against null elements during array iterations
    const existingItem = user.cartItems.find(
      (item) =>
        item?.product?.toString() === productId.toString() &&
        item.selectedSize === (selectedSize || ""),
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      user.cartItems.push({
        product: productId,
        quantity: 1,
        selectedSize: selectedSize || "",
      });
    }

    await user.save();
    // Return populated state smoothly
    return getCartProducts(req, res);
  } catch (error) {
    console.error("Error in addToCart controller:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const removeAllFromCart = async (req, res) => {
  try {
    const { cartItemId } = req.body;
    const user = req.user;

    if (!cartItemId) {
      user.cartItems = [];
    } else {
      // 🛡️ Safe comparison with optional chaining on item._id
      user.cartItems = user.cartItems.filter(
        (item) => item?._id?.toString() !== cartItemId.toString(),
      );
    }

    await user.save();
    return getCartProducts(req, res);
  } catch (error) {
    console.error("Error in removeAllFromCart controller:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const updateQuantity = async (req, res) => {
  try {
    const { id: cartItemId } = req.params;
    const { quantity } = req.body;
    const user = req.user;

    if (!cartItemId) {
      return res.status(400).json({ message: "Cart Item ID is required" });
    }

    // 🛡️ Safe search utilizing optional chaining
    const existingItem = user.cartItems.find(
      (item) => item?._id?.toString() === cartItemId.toString(),
    );

    if (existingItem) {
      if (quantity <= 0) {
        user.cartItems = user.cartItems.filter(
          (item) => item?._id?.toString() !== cartItemId.toString(),
        );
      } else {
        existingItem.quantity = quantity;
      }

      await user.save();
      return getCartProducts(req, res);
    } else {
      return res
        .status(404)
        .json({ message: "Cart item tracking index not found" });
    }
  } catch (error) {
    console.error("Error in updateQuantity controller:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
