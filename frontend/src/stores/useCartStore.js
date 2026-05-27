import { create } from "zustand";
import axios from "../lib/axios";
import { toast } from "react-hot-toast";

export const useCartStore = create((set, get) => ({
  cart: [],
  coupon: null,
  total: 0,
  subtotal: 0,

  getCartItems: async () => {
    try {
      const res = await axios.get("/cart");
      set({ cart: res.data });
      get().calculateTotals();
    } catch (error) {
      set({ cart: [] });
      toast.error(error.response?.data?.message || "An error occurred");
    }
  },

  clearCart: async () => {
    set({ cart: [], coupon: null, total: 0, subtotal: 0 });
  },

  addToCart: async (product, selectedSize = "") => {
    try {
      const res = await axios.post("/cart", {
        productId: product._id,
        selectedSize,
      });
      toast.success("Product added to cart");
      set({ cart: res.data });
      get().calculateTotals();
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
    }
  },

  removeFromCart: async (cartItemId) => {
    try {
      const res = await axios.delete(`/cart`, { data: { cartItemId } });
      set({ cart: res.data });
      get().calculateTotals();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete row item");
    }
  },

  updateQuantity: async (cartItemId, quantity) => {
    if (quantity === 0) {
      get().removeFromCart(cartItemId);
      return;
    }
    try {
      const res = await axios.put(`/cart/${cartItemId}`, { quantity });
      set({ cart: res.data });
      get().calculateTotals();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not modify counter value",
      );
    }
  },

  calculateTotals: () => {
    const { cart, coupon } = get();
    const subtotal = cart.reduce((sum, item) => {
      const price = Number(item.price) || 0;
      const quantity = Number(item.quantity) || 0;
      return sum + price * quantity;
    }, 0);

    let total = subtotal;
    if (coupon && coupon.discountPercentage) {
      const discount = subtotal * (Number(coupon.discountPercentage) / 100);
      total = subtotal - discount;
    }
    set({ subtotal, total });
  },
}));
