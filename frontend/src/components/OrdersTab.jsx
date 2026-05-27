import React, { useEffect, useState } from "react";
import axios from "../lib/axios";
import { Trash2 } from "lucide-react";

const OrdersTab = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDates, setSelectedDates] = useState({});

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get("/orders/admin/orders");
      setOrders(response.data);

      const datesObj = {};
      response.data.forEach((order) => {
        if (order.estimatedDeliveryDate) {
          const localDate = new Date(order.estimatedDeliveryDate);
          const formatted = localDate.toISOString().slice(0, 16);
          datesObj[order._id] = formatted;
        }
      });
      setSelectedDates(datesObj);
    } catch (error) {
      console.error("Failed fetching orders", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(`/orders/admin/orders/${orderId}`, {
        status: newStatus,
        estimatedDeliveryDate: selectedDates[orderId] || undefined,
      });
      fetchOrders();
    } catch (error) {
      alert("Could not alter order status configuration");
    }
  };

  const handleDateChangeSubmit = async (orderId, dateTimeVal) => {
    try {
      await axios.put(`/orders/admin/orders/${orderId}`, {
        estimatedDeliveryDate: dateTimeVal,
      });
      alert("Delivery schedule updated successfully!");
      fetchOrders();
    } catch (error) {
      alert("Could not update the delivery time window structure.");
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (
      !window.confirm(
        "Are you sure you want to permanently delete this order record?",
      )
    ) {
      return;
    }
    try {
      await axios.delete(`/orders/admin/orders/${orderId}`);
      setOrders((prevOrders) =>
        prevOrders.filter((order) => order._id !== orderId),
      );
    } catch (error) {
      console.error("Error deleting order:", error);
      alert("Failed to delete the order record. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="text-[#e8d5a0] text-center py-10 font-medium">
        Loading active client orders...
      </div>
    );
  }

  return (
    <div className="w-full">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        .ot-container {
          background: #0e0c09;
          border: 1px solid rgba(200, 168, 92, 0.15);
          border-radius: 2px;
          padding: 1.75rem;
          position: relative;
          overflow: hidden;
        }

        .ot-container::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, transparent, #c8a85c66, transparent);
        }

        .ot-header {
          margin-bottom: 1.75rem;
          padding-bottom: 1.4rem;
          border-bottom: 1px solid rgba(200, 168, 92, 0.15);
        }

        .ot-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem;
          font-weight: 600;
          color: #f0e6c8;
          letter-spacing: 0.02em;
          margin: 0;
        }

        .ot-empty {
          text-align: center;
          padding: 2rem;
          color: rgba(232, 213, 160, 0.45);
          font-size: 0.9rem;
        }

        .ot-table-wrapper {
          overflow-x: auto;
          width: 100%;
        }

        .ot-table {
          width: 100%;
          border-collapse: collapse;
          font-family: 'DM Sans', sans-serif;
        }

        .ot-table thead {
          background: rgba(200, 168, 92, 0.05);
        }

        .ot-table th {
          padding: 0.9rem 1rem;
          text-align: left;
          font-size: 0.62rem;
          font-weight: 500;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(200, 168, 92, 0.55);
          border-bottom: 1px solid rgba(200, 168, 92, 0.15);
          white-space: nowrap;
        }

        .ot-table td {
          padding: 1rem;
          border-bottom: 1px solid rgba(200, 168, 92, 0.08);
          color: #f0e6c8;
          font-size: 0.85rem;
        }

        .ot-table tbody tr:hover {
          background: rgba(200, 168, 92, 0.03);
        }

        .ot-user-name {
          font-weight: 500;
          color: #c8a85c;
          margin-bottom: 0.3rem;
          font-size: 0.9rem;
        }

        .ot-user-email {
          font-size: 0.75rem;
          color: rgba(232, 213, 160, 0.5);
          margin-bottom: 0.3rem;
        }

        .ot-user-phone {
          font-size: 0.75rem;
          color: #c8a85c;
          font-weight: 500;
        }

        .ot-product-item {
          display: flex;
          gap: 0.6rem;
          margin-bottom: 0.8rem;
          font-size: 0.8rem;
          align-items: flex-start;
        }

        .ot-product-item:last-child {
          margin-bottom: 0;
        }

        .ot-product-image {
          width: 40px;
          height: 40px;
          object-fit: cover;
          border: 1px solid rgba(200, 168, 92, 0.15);
          border-radius: 1px;
          flex-shrink: 0;
        }

        .ot-product-image-empty {
          width: 40px;
          height: 40px;
          background: rgba(200, 168, 92, 0.04);
          border: 1px solid rgba(200, 168, 92, 0.15);
          border-radius: 1px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.6rem;
          color: rgba(232, 213, 160, 0.3);
          flex-shrink: 0;
        }

        .ot-product-info {
          flex: 1;
          min-width: 0;
        }

        .ot-product-name {
          font-weight: 500;
          color: #f0e6c8;
          margin-bottom: 0.2rem;
          word-break: break-word;
        }

        .ot-product-meta {
          color: rgba(232, 213, 160, 0.5);
          font-size: 0.72rem;
          line-height: 1.3;
        }

        .ot-price {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          color: #c8a85c;
          font-size: 0.95rem;
          white-space: nowrap;
        }

        .ot-address {
          max-width: 150px;
          white-space: normal;
          word-break: break-word;
          color: rgba(232, 213, 160, 0.7);
          font-size: 0.8rem;
          line-height: 1.3;
        }

        .ot-status-section {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          min-width: 180px;
        }

        /* ✅ FIX: Better select styling */
        .ot-status-wrapper {
          position: relative;
        }

        .ot-status-select {
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;
          background: rgba(200, 168, 92, 0.08);
          border: 1px solid rgba(200, 168, 92, 0.15);
          border-radius: 1px;
          padding: 0.6rem 2rem 0.6rem 0.6rem;
          color: #f0e6c8;
          font-size: 0.8rem;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: border-color 0.25s ease;
          width: 100%;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23c8a85c' stroke-width='2'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/csvg%3e");
          background-repeat: no-repeat;
          background-position: right 0.5rem center;
          background-size: 1.5em 1.5em;
          padding-right: 2.5rem;
        }

        .ot-status-select:focus {
          outline: none;
          border-color: rgba(200, 168, 92, 0.45);
          background-color: rgba(200, 168, 92, 0.12);
        }

        /* ✅ Better option styling */
        .ot-status-select option {
          background: #1a1815;
          color: #f0e6c8;
          padding: 0.8rem;
          border: none;
          font-size: 0.85rem;
        }

        .ot-status-select option:checked {
          background: linear-gradient(#c8a85c, #c8a85c);
          background-color: #c8a85c;
          color: #07070a;
          font-weight: 600;
        }

        .ot-date-label {
          font-size: 0.62rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(200, 168, 92, 0.5);
          margin-bottom: 0.3rem;
        }

        .ot-date-input {
          background: rgba(200, 168, 92, 0.08);
          border: 1px solid rgba(200, 168, 92, 0.15);
          border-radius: 1px;
          padding: 0.6rem;
          color: #f0e6c8;
          font-size: 0.8rem;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: border-color 0.25s ease;
          width: 100%;
        }

        .ot-date-input:focus {
          outline: none;
          border-color: rgba(200, 168, 92, 0.45);
          background: rgba(200, 168, 92, 0.12);
        }

        .ot-delete-btn {
          background: #ef4444;
          border: none;
          color: #f0e6c8;
          padding: 0.6rem 0.8rem;
          cursor: pointer;
          transition: background 0.25s ease, transform 0.15s ease;
          border-radius: 1px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
        }

        .ot-delete-btn:hover {
          background: #dc2626;
          transform: translateY(-1px);
        }

        .ot-delete-btn:active {
          transform: translateY(0);
        }

        @media (max-width: 1400px) {
          .ot-table th,
          .ot-table td {
            padding: 0.8rem 0.7rem;
            font-size: 0.8rem;
          }

          .ot-status-section {
            min-width: 150px;
          }
        }

        @media (max-width: 1200px) {
          .ot-table th,
          .ot-table td {
            padding: 0.7rem 0.6rem;
            font-size: 0.75rem;
          }

          .ot-status-section {
            min-width: 140px;
          }

          .ot-address {
            max-width: 120px;
          }
        }
      `}</style>

      <div className="ot-container">
        <div className="ot-header">
          <h2 className="ot-title">Client Order Lists</h2>
        </div>

        {orders.length === 0 ? (
          <div className="ot-empty">
            No transactions recorded inside the app yet.
          </div>
        ) : (
          <div className="ot-table-wrapper">
            <table className="ot-table">
              <thead>
                <tr>
                  <th>Customer Details</th>
                  <th>Purchased Products</th>
                  <th>Total Cost</th>
                  <th>Shipment Address</th>
                  <th>Fulfillment Status & Delivery</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <p className="ot-user-name">
                        {order.user?.name || "Deleted User"}
                      </p>
                      <p className="ot-user-email">{order.user?.email}</p>
                      <p className="ot-user-phone">{order.phoneNumber}</p>
                    </td>
                    <td>
                      {order.products.map((item, idx) => (
                        <div key={idx} className="ot-product-item">
                          {item.image && item.image !== "" ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="ot-product-image"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.style.display = "none";
                              }}
                            />
                          ) : (
                            <div className="ot-product-image-empty">No Img</div>
                          )}
                          <div className="ot-product-info">
                            <div className="ot-product-name">
                              {item.name || "Product Unavailable"}
                            </div>
                            <div className="ot-product-meta">
                              Qty: {item.quantity}
                            </div>
                            {item.selectedSize && (
                              <div className="ot-product-meta">
                                Size: {item.selectedSize}
                              </div>
                            )}
                            <div className="ot-product-meta">₹{item.price}</div>
                          </div>
                        </div>
                      ))}
                    </td>
                    <td className="ot-price">₹{order.totalAmount}</td>
                    <td className="ot-address" title={order.shippingAddress}>
                      {order.shippingAddress}
                    </td>
                    <td>
                      <div className="ot-status-section">
                        <div className="ot-status-wrapper">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              handleStatusChange(order._id, e.target.value)
                            }
                            className="ot-status-select"
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>

                        <div>
                          <label className="ot-date-label">Set Date:</label>
                          <input
                            type="datetime-local"
                            value={selectedDates[order._id] || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              setSelectedDates((prev) => ({
                                ...prev,
                                [order._id]: val,
                              }));
                            }}
                            onBlur={(e) =>
                              handleDateChangeSubmit(order._id, e.target.value)
                            }
                            className="ot-date-input"
                          />
                        </div>
                      </div>
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <button
                        onClick={() => handleDeleteOrder(order._id)}
                        className="ot-delete-btn"
                        title="Delete Order Record"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersTab;
