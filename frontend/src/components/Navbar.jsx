import {
  ShoppingCart,
  UserPlus,
  LogIn,
  LogOut,
  Lock,
  Package,
} from "lucide-react"; // Imported Package icon
import { Link } from "react-router-dom";
import useUserStore from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";
import { useState, useEffect } from "react";

const Navbar = () => {
  const { user, logout } = useUserStore();
  const isAdmin = user?.role === "admin";
  const { cart, shouldAnimate } = useCartStore();
  const [scrolled, setScrolled] = useState(false);

  const totalItems = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');

        .nav-root {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          transition: all 0.4s ease;
        }
        .nav-root.scrolled {
          background: rgba(6, 6, 8, 0.92);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(180, 150, 80, 0.15);
        }
        .nav-root.top {
          background: linear-gradient(to bottom, rgba(0,0,0,0.6), transparent);
        }
        .nav-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2.5rem;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .nav-logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2rem;
          letter-spacing: 0.25em;
          color: #e8d5a0;
          text-decoration: none;
          position: relative;
        }
        .nav-logo::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 100%; height: 1px;
          background: linear-gradient(90deg, #c8a85c, transparent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }
        .nav-logo:hover::after { transform: scaleX(1); }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
          font-family: 'DM Sans', sans-serif;
        }
        .nav-link {
          font-size: 0.78rem;
          font-weight: 400;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(232, 213, 160, 0.65);
          text-decoration: none;
          position: relative;
          transition: color 0.3s ease;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -3px; left: 0;
          width: 0; height: 1px;
          background: #c8a85c;
          transition: width 0.3s ease;
        }
        .nav-link:hover { color: #e8d5a0; }
        .nav-link:hover::after { width: 100%; }

        .cart-btn {
          position: relative;
          color: rgba(232, 213, 160, 0.65);
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: color 0.3s ease;
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }
        .cart-btn:hover { color: #e8d5a0; }

        .cart-badge {
          position: absolute;
          top: -8px; right: -10px;
          background: #c8a85c;
          color: #060608;
          border-radius: 50%;
          width: 18px; height: 18px;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.65rem;
          font-weight: 600;
        }
        .cart-badge.pulse { animation: goldPulse 0.6s ease; }
        @keyframes goldPulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.4); box-shadow: 0 0 12px rgba(200,168,92,0.6); }
          100% { transform: scale(1); }
        }

        .btn-ghost {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 0.55rem 1.25rem;
          border: 1px solid rgba(200, 168, 92, 0.4);
          color: rgba(232, 213, 160, 0.8);
          background: transparent;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: flex; align-items: center; gap: 0.5rem;
        }
        .btn-ghost:hover {
          border-color: #c8a85c;
          color: #060608;
          background: #c8a85c;
        }
        .btn-solid {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 0.55rem 1.25rem;
          background: #c8a85c;
          color: #060608;
          border: 1px solid #c8a85c;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
          text-decoration: none;
          display: flex; align-items: center; gap: 0.5rem;
        }
        .btn-solid:hover {
          background: #e8d5a0;
          border-color: #e8d5a0;
        }

        .divider {
          width: 1px; height: 20px;
          background: rgba(200, 168, 92, 0.2);
        }

        @media (max-width: 640px) {
          .nav-inner { padding: 0 1.25rem; }
          .hide-mobile { display: none; }
        }
      `}</style>

      <header className={`nav-root ${scrolled ? "scrolled" : "top"}`}>
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            SKR Urban
          </Link>

          <nav className="nav-links">
            <Link to="/" className="nav-link">
              Home
            </Link>

            {isAdmin && (
              <Link
                to="/secret-dashboard"
                className="nav-link"
                style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}
              >
                <Lock size={13} />
                <span className="hide-mobile">Dashboard</span>
              </Link>
            )}

            {user && (
              <>
                {/* --- NEW: User Orders Tracker Navigation Link --- */}
                <div className="divider" />
                <Link
                  to="/my-orders"
                  className="nav-link"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                >
                  <Package size={14} />
                  <span className="hide-mobile">My Orders</span>
                </Link>

                <div className="divider" />
                <Link to="/cart" className="cart-btn">
                  <ShoppingCart size={18} />
                  <span className="hide-mobile">Cart</span>
                  {totalItems > 0 && (
                    <span
                      className={`cart-badge ${shouldAnimate ? "pulse" : ""}`}
                    >
                      {totalItems}
                    </span>
                  )}
                </Link>
              </>
            )}

            <div className="divider" />

            {user ? (
              <button className="btn-ghost" onClick={logout}>
                <LogOut size={14} />
                <span className="hide-mobile">Log Out</span>
              </button>
            ) : (
              <>
                <Link to="/signup" className="btn-solid">
                  <UserPlus size={14} />
                  <span className="hide-mobile">Sign Up</span>
                </Link>
                <Link to="/login" className="btn-ghost">
                  <LogIn size={14} />
                  <span className="hide-mobile">Login</span>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
    </>
  );
};

export default Navbar;
