import { useEffect } from "react";
import useProductStore from "../stores/useProductStore";
import useUserStore from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";

const CategoryPage = () => {
  const { fetchProductsByCategory, products } = useProductStore();
  const { user } = useUserStore();
  const { addToCart } = useCartStore();
  const { category } = useParams();

  useEffect(() => {
    fetchProductsByCategory(category);
  }, [category]);

  const displayName = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        .cp-wrap {
          background: #07070a;
          min-height: 100vh;
        }

        /* Hero banner */
        .cp-banner {
          position: relative;
          padding: 7rem 2rem 3.5rem;
          text-align: center;
          overflow: hidden;
        }
        .cp-banner::before {
          content: '';
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 60% 50% at 50% 60%, rgba(200,168,92,0.06) 0%, transparent 65%),
            linear-gradient(180deg, #07070a 0%, #0e0c09 50%, #07070a 100%);
          pointer-events: none;
        }
        .cp-banner-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(200,168,92,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,168,92,0.03) 1px, transparent 1px);
          background-size: 72px 72px;
          pointer-events: none;
        }
        .cp-eyebrow {
          position: relative;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.62rem;
          letter-spacing: 0.5em;
          text-transform: uppercase;
          color: #c8a85c;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
        }
        .cp-eyebrow::before, .cp-eyebrow::after {
          content: '';
          width: 36px; height: 1px;
          background: rgba(200,168,92,0.35);
        }
        .cp-title {
          position: relative;
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3rem, 8vw, 6rem);
          letter-spacing: 0.06em;
          color: #f0e6c8;
          line-height: 0.95;
          margin-bottom: 0.75rem;
        }
        .cp-subtitle {
          position: relative;
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem;
          font-weight: 300;
          font-style: italic;
          color: rgba(232,213,160,0.4);
          letter-spacing: 0.06em;
        }

        /* Gold divider */
        .cp-divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem 2.5rem;
        }
        .cp-divider::before, .cp-divider::after {
          content: ''; flex: 1; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200,168,92,0.2));
        }
        .cp-divider::after {
          background: linear-gradient(90deg, rgba(200,168,92,0.2), transparent);
        }
        .cp-diamond {
          width: 6px; height: 6px;
          border: 1px solid rgba(200,168,92,0.35);
          transform: rotate(45deg);
          background: rgba(200,168,92,0.1);
          flex-shrink: 0;
        }

        /* Products section */
        .cp-products {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem 5rem;
        }
        .cp-count {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.6rem;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: rgba(200,168,92,0.45);
          margin-bottom: 1.75rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .cp-count-num {
          background: rgba(200,168,92,0.08);
          border: 1px solid rgba(200,168,92,0.18);
          color: #c8a85c;
          font-size: 0.62rem;
          padding: 0.15rem 0.65rem;
          font-weight: 500;
          letter-spacing: 0.2em;
        }

        /* Empty state */
        .cp-empty {
          text-align: center;
          padding: 5rem 2rem;
          grid-column: 1 / -1;
          border: 1px solid rgba(200,168,92,0.08);
          background: rgba(200,168,92,0.02);
        }
        .cp-empty-icon {
          width: 60px; height: 60px;
          border: 1px solid rgba(200,168,92,0.2);
          margin: 0 auto 1.25rem;
          display: flex; align-items: center; justify-content: center;
          color: rgba(200,168,92,0.35);
          font-size: 1.5rem;
        }
        .cp-empty h2 {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.6rem;
          letter-spacing: 0.1em;
          color: rgba(240,230,200,0.5);
        }
        .cp-empty p {
          font-family: 'Cormorant Garamond', serif;
          font-size: 0.95rem;
          font-style: italic;
          color: rgba(232,213,160,0.3);
          margin-top: 0.5rem;
        }
      `}</style>

      <div className="cp-wrap">
        {/* Banner */}
        <div className="cp-banner">
          <div className="cp-banner-grid" />
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="cp-eyebrow">SirVa Collection</p>
            <h1 className="cp-title">{displayName}</h1>
            <p className="cp-subtitle">
              Curated styles for the discerning wardrobe
            </p>
          </motion.div>
        </div>

        <div className="cp-divider">
          <div className="cp-diamond" />
        </div>

        {/* Products grid */}
        <motion.div
          className="cp-products"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {products?.length > 0 && (
            <div className="cp-count">
              <span className="cp-count-num">{products.length}</span>
              {products.length === 1 ? "Product" : "Products"} found
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 justify-items-center">
            {products?.length === 0 && (
              <div className="cp-empty" style={{ gridColumn: "1 / -1" }}>
                <div className="cp-empty-icon">✦</div>
                <h2>No Products Found</h2>
                <p>This collection is being curated. Check back soon.</p>
              </div>
            )}
            {products?.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                user={user}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default CategoryPage;
