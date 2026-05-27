import React, { useState } from "react";
import { useCartStore } from "../stores/useCartStore";
import axios from "../lib/axios";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  "pk_test_51TaCvFDWOkWCHO24KfDwl6rL1VkaS7m0lyodKaUGioGFFramd4uAi0hPnpat8zQccYVPQZbdWCBpnTW8YT4xYj0n00FmVi39Z2",
);

const OrderSummary = () => {
  const { cart, total, coupon } = useCartStore();
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!address || !phone) {
      alert(
        "Please fill out your delivery address and phone number before checkout.",
      );
      return;
    }
    setLoading(true);
    try {
      const stripe = await stripePromise;
      const res = await axios.post("/payments/create-checkout-session", {
        products: cart,
        couponCode: coupon ? coupon.code : null,
        shippingAddress: address,
        phoneNumber: phone,
      });
      const { id } = res.data;
      await stripe.redirectToCheckout({ sessionId: id });
    } catch (error) {
      console.error("Payment setup error: ", error);
      alert("Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        .os-wrap {
          background: #0e0c09;
          border: 1px solid rgba(200,168,92,0.15);
          border-radius: 2px;
          padding: 1.75rem;
          position: relative;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        /* Gold left accent line */
        .os-wrap::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, transparent, #c8a85c66, transparent);
        }

        .os-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.35rem;
          font-weight: 600;
          color: #f0e6c8;
          margin: 0 0 1.4rem;
          letter-spacing: 0.02em;
        }

        /* Price rows */
        .os-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.55rem 0;
        }
        .os-row-label {
          font-size: 0.78rem;
          letter-spacing: 0.05em;
          color: rgba(232,213,160,0.45);
          text-transform: uppercase;
        }
        .os-row-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem;
          font-weight: 600;
          color: #f0e6c8;
        }
        .os-row-discount .os-row-label { color: rgba(200,168,92,0.7); }
        .os-row-discount .os-row-value { color: #c8a85c; }

        .os-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200,168,92,0.15), transparent);
          margin: 0.75rem 0;
        }

        .os-total-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          padding: 0.6rem 0 1.25rem;
        }
        .os-total-label {
          font-size: 0.65rem;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: rgba(200,168,92,0.55);
        }
        .os-total-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem;
          font-weight: 600;
          color: #c8a85c;
        }

        /* Shipping section */
        .os-shipping-head {
          font-size: 0.58rem;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: #c8a85c;
          margin-bottom: 1rem;
        }

        .os-field { margin-bottom: 0.9rem; }
        .os-field label {
          display: block;
          font-size: 0.62rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(200,168,92,0.5);
          margin-bottom: 0.45rem;
        }
        .os-field input,
        .os-field textarea {
          width: 100%;
          background: rgba(200,168,92,0.04);
          border: 1px solid rgba(200,168,92,0.15);
          border-radius: 1px;
          padding: 0.65rem 0.85rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          color: #f0e6c8;
          outline: none;
          transition: border-color 0.25s ease;
          resize: none;
          box-sizing: border-box;
        }
        .os-field input::placeholder,
        .os-field textarea::placeholder {
          color: rgba(232,213,160,0.2);
        }
        .os-field input:focus,
        .os-field textarea:focus {
          border-color: rgba(200,168,92,0.45);
          background: rgba(200,168,92,0.07);
        }

        /* Checkout button */
        .os-btn {
          width: 100%;
          background: #c8a85c;
          border: none;
          color: #07070a;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          padding: 1rem;
          cursor: pointer;
          transition: background 0.25s ease, transform 0.15s ease;
          border-radius: 1px;
          margin-top: 0.5rem;
        }
        .os-btn:hover:not(:disabled) {
          background: #e8d5a0;
          transform: translateY(-1px);
        }
        .os-btn:active:not(:disabled) {
          transform: translateY(0);
        }
        .os-btn:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }

        /* Loading dots animation */
        .os-btn-loading::after {
          content: '...';
          display: inline-block;
          animation: osDots 1.2s steps(4, end) infinite;
          width: 1.5em;
          overflow: hidden;
          vertical-align: bottom;
        }
        @keyframes osDots {
          0%  { width: 0 }
          33% { width: 0.5em }
          66% { width: 1em }
          100%{ width: 1.5em }
        }
      `}</style>

      <div className="os-wrap">
        <p className="os-title">Order Summary</p>

        {/* Price breakdown */}
        <div className="os-row">
          <span className="os-row-label">Subtotal</span>
          <span className="os-row-value">₹{total.toFixed(2)}</span>
        </div>

        {coupon && (
          <div className="os-row os-row-discount">
            <span className="os-row-label">
              Discount ({coupon.discountPercentage}%)
            </span>
            <span className="os-row-value">−{coupon.discountPercentage}%</span>
          </div>
        )}

        <div className="os-divider" />

        <div className="os-total-row">
          <span className="os-total-label">Total</span>
          <span className="os-total-value">₹{total.toFixed(2)}</span>
        </div>

        <div className="os-divider" />

        {/* Shipping fields */}
        <p className="os-shipping-head" style={{ marginTop: "1.25rem" }}>
          Shipping Details
        </p>

        <div className="os-field">
          <label>Phone Number</label>
          <input
            type="text"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="os-field">
          <label>Delivery Address</label>
          <textarea
            rows={3}
            placeholder="House No, Street, City, State, Pincode"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <button
          className={`os-btn ${loading ? "os-btn-loading" : ""}`}
          onClick={handlePayment}
          disabled={loading}
        >
          {loading ? "Redirecting" : "Proceed to Checkout"}
        </button>
      </div>
    </>
  );
};

export default OrderSummary;
