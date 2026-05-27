import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";
import { useUserStore } from "../stores/useUserStore";
import { motion } from "framer-motion";
import CartItem from "../components/CartItem";
import PeopleAlsoBought from "../components/PeopleAlsoBought";
import OrderSummary from "../components/OrderSummary";

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart } = useCartStore();
  const { user } = useUserStore();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        .cart-page {
          background: #07070a;
          min-height: 100vh;
          padding: 6rem 0 4rem;
        }
        .cart-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        /* Page title */
        .cart-page-title {
          margin-bottom: 2.5rem;
        }
        .cart-page-eyebrow {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.6rem;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: #c8a85c;
          margin-bottom: 0.5rem;
        }
        .cart-page-h {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          letter-spacing: 0.06em;
          color: #f0e6c8;
          line-height: 1;
        }
        .cart-page-h span {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-weight: 300;
          color: #c8a85c;
          font-size: 0.75em;
        }

        /* Gold divider */
        .cart-divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2.5rem;
        }
        .cart-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, rgba(200,168,92,0.25), transparent);
        }
        .cart-diamond {
          width: 6px; height: 6px;
          border: 1px solid rgba(200,168,92,0.4);
          transform: rotate(45deg);
          background: rgba(200,168,92,0.1);
          flex-shrink: 0;
        }

        /* Layout */
        .cart-layout {
          display: flex;
          gap: 2rem;
          align-items: flex-start;
        }
        .cart-items-col {
          flex: 1;
          min-width: 0;
        }
        .cart-summary-col {
          width: 360px;
          flex-shrink: 0;
        }
        @media (max-width: 1024px) {
          .cart-layout { flex-direction: column; }
          .cart-summary-col { width: 100%; }
        }

        .cart-items-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        /* Item count badge */
        .cart-count {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(200,168,92,0.5);
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .cart-count-num {
          background: rgba(200,168,92,0.1);
          border: 1px solid rgba(200,168,92,0.2);
          color: #c8a85c;
          font-size: 0.65rem;
          padding: 0.15rem 0.6rem;
          font-weight: 500;
        }
      `}</style>

      <div className="cart-page">
        <div className="cart-inner">
          <div className="cart-page-title">
            <p className="cart-page-eyebrow">Your Selection</p>
            <h1 className="cart-page-h">
              Shopping <span>Cart</span>
            </h1>
          </div>
          <div className="cart-divider">
            <div className="cart-diamond" />
          </div>

          <div className="cart-layout">
            <motion.div
              className="cart-items-col"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {cart.length === 0 ? (
                <EmptyCartUI />
              ) : (
                <>
                  <div className="cart-count">
                    <span className="cart-count-num">{cart.length}</span>
                    {cart.length === 1 ? "Item" : "Items"} in your cart
                  </div>
                  <div className="cart-items-list">
                    {cart.map((item) => (
                      <CartItem
                        key={item._id}
                        item={item}
                        onUpdateQuantity={updateQuantity}
                        onRemove={removeFromCart}
                      />
                    ))}
                  </div>
                </>
              )}
              {cart.length > 0 && <PeopleAlsoBought user={user} />}
            </motion.div>

            {cart.length > 0 && (
              <motion.div
                className="cart-summary-col"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <OrderSummary />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CartPage;

const EmptyCartUI = () => (
  <motion.div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "5rem 2rem",
      textAlign: "center",
      border: "1px solid rgba(200,168,92,0.08)",
      background: "rgba(200,168,92,0.02)",
    }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div
      style={{
        width: 72,
        height: 72,
        border: "1px solid rgba(200,168,92,0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "1.5rem",
        background: "rgba(200,168,92,0.05)",
      }}
    >
      <ShoppingCart size={28} color="rgba(200,168,92,0.5)" />
    </div>
    <h3
      style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "1.8rem",
        letterSpacing: "0.1em",
        color: "#f0e6c8",
        marginBottom: "0.5rem",
      }}
    >
      Your Cart is Empty
    </h3>
    <p
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "1rem",
        fontWeight: 300,
        fontStyle: "italic",
        color: "rgba(232,213,160,0.4)",
        marginBottom: "2rem",
      }}
    >
      Discover our curated collection and add your favourites.
    </p>
    <Link
      to="/"
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.68rem",
        letterSpacing: "0.28em",
        textTransform: "uppercase",
        padding: "0.85rem 2.25rem",
        background: "#c8a85c",
        color: "#07070a",
        fontWeight: 500,
        textDecoration: "none",
        transition: "background 0.3s ease",
        display: "inline-block",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "#e8d5a0")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "#c8a85c")}
    >
      Explore Collection
    </Link>
  </motion.div>
);
