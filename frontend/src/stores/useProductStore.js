import { create } from "zustand";
import toast from "react-hot-toast";
import axios from "../lib/axios";

export const useProductStore = create((set, get) => ({
  products: [],
  loading: false,

  setProducts: (products) => set({ products }),

  createProduct: async (productData) => {
    set({ loading: true });
    try {
      // Process images before sending
      let processedData = { ...productData };

      // Handle main image
      if (productData.image && productData.image instanceof File) {
        const base64Image = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(productData.image);
        });
        processedData.image = base64Image;
      }

      // Handle additional images
      if (
        productData.images &&
        Array.isArray(productData.images) &&
        productData.images.length > 0
      ) {
        const processedImages = [];
        for (const img of productData.images) {
          if (img instanceof File) {
            const base64Image = await new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(reader.result);
              reader.onerror = reject;
              reader.readAsDataURL(img);
            });
            processedImages.push(base64Image);
          } else if (typeof img === "string") {
            processedImages.push(img);
          }
        }
        processedData.images = processedImages;
      }

      console.log("Sending product data with images:", {
        hasMainImage: !!processedData.image,
        additionalImagesCount: processedData.images?.length || 0,
      });

      const res = await axios.post("/products", processedData);
      set((prevState) => ({
        products: [...prevState.products, res.data],
        loading: false,
      }));
      toast.success("Product created successfully!");
      return res.data;
    } catch (error) {
      console.error("Create product error:", error.response?.data);
      toast.error(error.response?.data?.message || "Failed to create product");
      set({ loading: false });
      throw error;
    }
  },

  fetchAllProducts: async () => {
    set({ loading: true });
    try {
      const response = await axios.get("/products");
      set({ products: response.data.products, loading: false });
    } catch (error) {
      console.error("Fetch products error:", error.response?.data);
      set({ error: "Failed to fetch products", loading: false });
      toast.error(error.response?.data?.error || "Failed to fetch products");
    }
  },

  fetchProductsByCategory: async (category) => {
    set({ loading: true });
    try {
      const response = await axios.get(`/products/category/${category}`);
      set({ products: response.data.products, loading: false });
    } catch (error) {
      console.error("Fetch by category error:", error.response?.data);
      set({ error: "Failed to fetch products", loading: false });
      toast.error(error.response?.data?.error || "Failed to fetch products");
    }
  },

  deleteProduct: async (productId) => {
    set({ loading: true });
    try {
      await axios.delete(`/products/${productId}`);
      set((prevProducts) => ({
        products: prevProducts.products.filter(
          (product) => product._id !== productId,
        ),
        loading: false,
      }));
      toast.success("Product deleted successfully!");
    } catch (error) {
      console.error("Delete product error:", error.response?.data);
      set({ loading: false });
      toast.error(error.response?.data?.error || "Failed to delete product");
    }
  },

  toggleFeaturedProduct: async (productId) => {
    set({ loading: true });
    try {
      const response = await axios.patch(`/products/${productId}`);
      set((prevProducts) => ({
        products: prevProducts.products.map((product) =>
          product._id === productId
            ? { ...product, isFeatured: response.data.isFeatured }
            : product,
        ),
        loading: false,
      }));
      toast.success("Product featured status updated!");
    } catch (error) {
      console.error("Toggle featured error:", error.response?.data);
      set({ loading: false });
      toast.error(error.response?.data?.error || "Failed to update product");
    }
  },

  fetchFeaturedProducts: async () => {
    set({ loading: true });
    try {
      const response = await axios.get("/products/featured");
      const products = Array.isArray(response.data)
        ? response.data
        : (response.data.products ?? []);
      set({ products, loading: false });
    } catch (error) {
      console.error("Fetch featured products error:", error);
      set({ error: "Failed to fetch featured products", loading: false });
    }
  },
}));

export default useProductStore;
