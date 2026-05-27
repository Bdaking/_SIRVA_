import React, { useEffect, useState } from "react";
import axios from "../lib/axios";
import { Trash2 } from "lucide-react";

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    fixExistingOrders();
  }, []);

  const fixExistingOrders = async () => {
    try {
      await axios.post("/orders/admin/fix-orders");
      fetchOrders();
    } catch (error) {
      console.log("Error fixing orders:", error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get("/orders/user/my-orders");

      const processedOrders = response.data.map((order) => ({
        ...order,
        products: order.products.map((item) => ({
          ...item,
          name:
            item.name && item.name !== "Deleted Product"
              ? item.name
              : "Product Unavailable",
          image: item.image || "",
        })),
      }));

      setOrders(processedOrders);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) {
      return;
    }

    try {
      const response = await axios.delete(`/orders/user/orders/${orderId}`);
      alert(response.data.message || "Order cancelled successfully!");

      setOrders((prevOrders) =>
        prevOrders.filter((order) => order._id !== orderId),
      );
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Failed to cancel order.";
      alert(errorMsg);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Processing":
        return "text-amber-500";
      case "Shipped":
        return "text-blue-400";
      case "Delivered":
        return "text-emerald-400";
      default:
        return "text-red-400";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0e0c09] text-white pt-24 p-6 flex items-center justify-center">
        <div className="text-center font-medium text-[#e8d5a0]">
          Loading orders...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0e0c09] text-white pt-24 p-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        .mo-container {
          max-width: 1100px;
          margin: 0 auto;
        }

        .mo-header {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.2rem;
          font-weight: 600;
          color: #f0e6c8;
          margin-bottom: 2rem;
          letter-spacing: 0.02em;
        }

        .mo-empty {
          background: rgba(200, 168, 92, 0.04);
          border: 1px solid rgba(200, 168, 92, 0.15);
          border-radius: 2px;
          padding: 3rem;
          text-align: center;
          color: rgba(232, 213, 160, 0.45);
        }

        .mo-order-card {
          background: #0e0c09;
          border: 1px solid rgba(200, 168, 92, 0.15);
          border-radius: 2px;
          padding: 1.75rem;
          margin-bottom: 2rem;
          position: relative;
          overflow: hidden;
        }

        /* Gold left accent line */
        .mo-order-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, transparent, #c8a85c66, transparent);
        }

        .mo-order-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding-bottom: 1.4rem;
          border-bottom: 1px solid rgba(200, 168, 92, 0.15);
          margin-bottom: 1.4rem;
        }

        .mo-order-id {
          font-size: 0.58rem;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: rgba(200, 168, 92, 0.55);
          margin-bottom: 0.4rem;
        }

        .mo-order-id-value {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          color: #f0e6c8;
          font-mono: monospace;
        }

        .mo-status-badge {
          text-align: right;
        }

        .mo-status-label {
          font-size: 0.58rem;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: rgba(200, 168, 92, 0.55);
          margin-bottom: 0.4rem;
        }

        .mo-status-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .mo-products {
          margin-bottom: 1.4rem;
        }

        .mo-product-item {
          display: flex;
          gap: 1rem;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(200, 168, 92, 0.08);
        }

        .mo-product-item:last-child {
          border-bottom: none;
        }

        .mo-product-image {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border: 1px solid rgba(200, 168, 92, 0.15);
          border-radius: 1px;
          flex-shrink: 0;
        }

        .mo-product-image-empty {
          width: 80px;
          height: 80px;
          background: rgba(200, 168, 92, 0.04);
          border: 1px solid rgba(200, 168, 92, 0.15);
          border-radius: 1px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.65rem;
          color: rgba(232, 213, 160, 0.3);
          flex-shrink: 0;
        }

        .mo-product-info {
          flex: 1;
        }

        .mo-product-name {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 500;
          color: #f0e6c8;
          margin-bottom: 0.3rem;
        }

        .mo-product-detail {
          font-size: 0.75rem;
          color: rgba(232, 213, 160, 0.5);
          margin-bottom: 0.2rem;
        }

        .mo-product-size {
          font-size: 0.75rem;
          color: #c8a85c;
          font-weight: 500;
        }

        .mo-product-price {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem;
          font-weight: 600;
          color: #c8a85c;
          text-align: right;
        }

        .mo-order-footer {
          border-top: 1px solid rgba(200, 168, 92, 0.15);
          padding-top: 1.4rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .mo-address-section {
          flex: 1;
        }

        .mo-address-label {
          font-size: 0.65rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(200, 168, 92, 0.5);
          margin-bottom: 0.4rem;
        }

        .mo-address-text {
          font-size: 0.85rem;
          color: #f0e6c8;
          line-height: 1.5;
          word-break: break-word;
        }

        .mo-footer-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .mo-total-section {
          text-align: right;
        }

        .mo-total-label {
          font-size: 0.65rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(200, 168, 92, 0.5);
          margin-bottom: 0.4rem;
        }

        .mo-total-value {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.5rem;
          font-weight: 600;
          color: #c8a85c;
        }

        .mo-cancel-btn {
          background: #ef4444;
          border: none;
          color: #f0e6c8;
          padding: 0.7rem 1.2rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.25s ease, transform 0.15s ease;
          border-radius: 1px;
          white-space: nowrap;
        }

        .mo-cancel-btn:hover {
          background: #dc2626;
          transform: translateY(-1px);
        }

        .mo-cancel-btn:active {
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .mo-order-header {
            flex-direction: column;
            gap: 1rem;
          }

          .mo-status-badge {
            text-align: left;
          }

          .mo-footer-actions {
            flex-direction: column;
            align-items: flex-start;
          }

          .mo-total-section {
            text-align: left;
            width: 100%;
          }

          .mo-cancel-btn {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>

      <div className="mo-container">
        <h1 className="mo-header">Your Orders</h1>

        {orders.length === 0 ? (
          <div className="mo-empty">
            <p>No orders found. Start shopping now!</p>
          </div>
        ) : (
          <div>
            {orders.map((order) => (
              <div key={order._id} className="mo-order-card">
                <div className="mo-order-header">
                  <div>
                    <p className="mo-order-id">Order ID</p>
                    <p className="mo-order-id-value">{order._id}</p>
                  </div>

                  <div className="mo-status-badge">
                    <p className="mo-status-label">Status</p>
                    <p
                      className={`mo-status-value ${getStatusColor(order.status)}`}
                    >
                      {order.status}
                    </p>
                  </div>
                </div>

                <div className="mo-products">
                  {order.products.map((item, index) => (
                    <div key={index} className="mo-product-item">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="mo-product-image"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="mo-product-image-empty">No Image</div>
                      )}

                      <div className="mo-product-info">
                        <p className="mo-product-name">{item.name}</p>
                        <p className="mo-product-detail">
                          Quantity: {item.quantity}
                        </p>
                        {item.selectedSize && (
                          <p className="mo-product-size">
                            Size: {item.selectedSize}
                          </p>
                        )}
                        <p className="mo-product-detail">₹{item.price}</p>
                      </div>

                      <div className="mo-product-price">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mo-order-footer">
                  <div className="mo-address-section">
                    <p className="mo-address-label">Shipping Address</p>
                    <p className="mo-address-text">
                      {order.shippingAddress || "N/A"}
                    </p>
                  </div>

                  <div className="mo-footer-actions">
                    <div className="mo-total-section">
                      <p className="mo-total-label">Total Amount</p>
                      <p className="mo-total-value">
                        ₹{order.totalAmount.toFixed(2)}
                      </p>
                    </div>

                    {order.status === "Processing" && (
                      <button
                        onClick={() => handleCancelOrder(order._id)}
                        className="mo-cancel-btn"
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrdersPage;
