import Product from "../models/product.model.js";
import redis from "../lib/redis.js";
import cloudinary from "../lib/cloudinary.js";

// ── Startup credential check ──────────────────────────────────────────────────
console.log("Cloudinary config:", {
  cloud_name: cloudinary.config().cloud_name,
  api_key: cloudinary.config().api_key ? "✅ Set" : "❌ Missing",
  api_secret: cloudinary.config().api_secret ? "✅ Set" : "❌ Missing",
});

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ products });
  } catch (error) {
    console.log("Error in getAllProducts controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getFeaturedProducts = async (req, res) => {
  try {
    let featuredProducts = null;
    try {
      const cached = await redis.get("featured_products");

      // FIX: Verify type first before processing string manipulation methods
      if (cached) {
        if (typeof cached === "string" && cached.trim().startsWith("[")) {
          featuredProducts = JSON.parse(cached);
        } else if (Array.isArray(cached)) {
          // If the Redis client automatically parsed it into an Array type
          featuredProducts = cached;
        } else {
          // If it is a non-null corrupted data type structure, flush it out
          await redis.del("featured_products");
          console.log("Deleted corrupted Redis key data: featured_products");
        }
      }
    } catch (redisErr) {
      console.log(
        "Redis read failed, falling back to MongoDB:",
        redisErr.message,
      );
    }

    if (!featuredProducts) {
      featuredProducts = await Product.find({ isFeatured: true }).lean();
      if (featuredProducts.length > 0) {
        try {
          await redis.set(
            "featured_products",
            JSON.stringify(featuredProducts),
          );
        } catch (redisErr) {
          console.log("Redis write failed:", redisErr.message);
        }
      }
    }

    res.json(featuredProducts || []);
  } catch (error) {
    console.log("Error in getFeaturedProducts controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      image,
      images,
      category,
      availableSizes,
    } = req.body;

    console.log("Received product data:", {
      name,
      description,
      price,
      category,
      hasMainImage: !!image,
      additionalImagesCount: images?.length || 0,
      imageType: image ? typeof image : "none",
      availableSizes: availableSizes?.length || 0,
    });

    if (!name || !description || !price || !category) {
      return res.status(400).json({
        message: "Missing required fields: name, description, price, category",
      });
    }

    if (req.user && req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }

    let mainImageUrl = "";
    if (image && typeof image === "string" && image.startsWith("data:image")) {
      try {
        console.log("Uploading main image to Cloudinary...");
        const cloudinaryResponse = await cloudinary.uploader.upload(image, {
          folder: "products",
          timeout: 60000,
        });
        mainImageUrl = cloudinaryResponse.secure_url;
        console.log("Main image uploaded successfully:", mainImageUrl);
      } catch (cloudinaryError) {
        console.error("Cloudinary upload error:", cloudinaryError.message);
        mainImageUrl = "";
      }
    } else if (image && typeof image === "string") {
      mainImageUrl = image;
      console.log("Using existing image URL:", mainImageUrl);
    }

    const uploadedImages = [];
    if (images && Array.isArray(images) && images.length > 0) {
      console.log(`Processing ${images.length} additional images...`);
      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        if (typeof img === "string" && img.startsWith("data:image")) {
          try {
            console.log(`Uploading additional image ${i + 1}...`);
            const result = await cloudinary.uploader.upload(img, {
              folder: "products",
              timeout: 60000,
            });
            uploadedImages.push(result.secure_url);
            console.log(`Additional image ${i + 1} uploaded successfully`);
          } catch (cloudinaryError) {
            console.error(
              `Failed to upload additional image ${i + 1}:`,
              cloudinaryError.message,
            );
          }
        } else if (typeof img === "string" && img.startsWith("http")) {
          uploadedImages.push(img);
          console.log(`Using existing image URL for additional image ${i + 1}`);
        }
      }
      console.log(
        `Successfully uploaded ${uploadedImages.length} of ${images.length} images`,
      );
    }

    let parsedSizes = availableSizes;
    if (typeof availableSizes === "string") {
      try {
        parsedSizes = JSON.parse(availableSizes);
      } catch (e) {
        parsedSizes = [];
      }
    }

    const product = await Product.create({
      name,
      description,
      price: Number(price),
      image: mainImageUrl,
      images: uploadedImages,
      availableSizes: parsedSizes || [],
      category,
      isFeatured: false,
    });

    console.log("Product created successfully:", {
      id: product._id,
      name: product.name,
      imageCount: product.images?.length,
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("Error in createProduct controller:", error.message);
    res.status(500).json({
      message: "Server error while creating product",
      error: error.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.image && product.image.includes("cloudinary.com")) {
      try {
        const urlParts = product.image.split("/");
        const filename = urlParts[urlParts.length - 1];
        const publicId = `products/${filename.split(".")}`;
        await cloudinary.uploader.destroy(publicId);
        console.log("Deleted main image from Cloudinary:", publicId);
      } catch (error) {
        console.log(
          "Error deleting main image from Cloudinary:",
          error.message,
        );
      }
    }

    if (product.images && product.images.length > 0) {
      console.log(`Deleting ${product.images.length} additional images...`);
      for (let i = 0; i < product.images.length; i++) {
        const img = product.images[i];
        if (img && img.includes("cloudinary.com")) {
          try {
            const urlParts = img.split("/");
            const filename = urlParts[urlParts.length - 1];
            const publicId = `products/${filename.split(".")}`;
            await cloudinary.uploader.destroy(publicId);
            console.log(`Deleted additional image ${i + 1}:`, publicId);
          } catch (err) {
            console.log(
              `Error deleting additional image ${i + 1}:`,
              err.message,
            );
          }
        }
      }
    }

    await Product.findByIdAndDelete(req.params.id);
    await updateFeaturedProductCache();

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.log("Error in deleteProduct controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getRecommendedProducts = async (req, res) => {
  try {
    const products = await Product.aggregate([
      { $sample: { size: 4 } },
      {
        $project: {
          _id: 1,
          name: 1,
          description: 1,
          image: 1,
          images: 1,
          price: 1,
          category: 1,
        },
      },
    ]);
    res.json(products);
  } catch (error) {
    console.log("Error in getRecommendedProducts controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getProductsBycategory = async (req, res) => {
  const { category } = req.params;
  try {
    const products = await Product.find({ category });
    res.json({ products });
  } catch (error) {
    console.log("Error in getProductsByCategory controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const toggleFeaturedProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.isFeatured = !product.isFeatured;
    const updatedProduct = await product.save();
    await updateFeaturedProductCache();

    res.json(updatedProduct);
  } catch (error) {
    console.log("Error in toggleFeaturedProduct controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

async function updateFeaturedProductCache() {
  try {
    const featuredProducts = await Product.find({ isFeatured: true }).lean();
    await redis.set("featured_products", JSON.stringify(featuredProducts));
    console.log("Featured products cache updated:", featuredProducts.length);
  } catch (error) {
    console.log("Error in updateFeaturedProductCache", error.message);
  }
}

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (
      updates.image &&
      typeof updates.image === "string" &&
      updates.image.startsWith("data:image")
    ) {
      try {
        if (product.image && product.image.includes("cloudinary.com")) {
          const urlParts = product.image.split("/");
          const filename = urlParts[urlParts.length - 1];
          const publicId = `products/${filename.split(".")}`;
          await cloudinary.uploader.destroy(publicId);
        }

        const cloudinaryResponse = await cloudinary.uploader.upload(
          updates.image,
          {
            folder: "products",
            timeout: 60000,
          },
        );
        updates.image = cloudinaryResponse.secure_url;
      } catch (error) {
        console.error("Error updating image:", error.message);
      }
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updates, {
      new: true,
    });

    if (updates.isFeatured !== undefined) {
      await updateFeaturedProductCache();
    }

    res.json(updatedProduct);
  } catch (error) {
    console.log("Error in updateProduct controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
