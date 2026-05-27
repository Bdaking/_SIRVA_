import { useEffect, useState, useCallback, useRef } from "react";
import { ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";

const FeaturedProducts = ({ featuredProducts }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);
  const { addToCart } = useCartStore();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsPerPage(1);
      else if (window.innerWidth < 768) setItemsPerPage(2);
      else if (window.innerWidth < 1024) setItemsPerPage(3);
      else setItemsPerPage(4);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = prev + itemsPerPage;
      return next >= featuredProducts.length ? 0 : next;
    });
  }, [itemsPerPage, featuredProducts.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const p = prev - itemsPerPage;
      return p < 0 ? Math.max(0, featuredProducts.length - itemsPerPage) : p;
    });
  };

  useEffect(() => {
    if (!isAutoPlaying || !featuredProducts.length) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide, featuredProducts.length]);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  const totalPages = Math.ceil(featuredProducts.length / itemsPerPage);
  const currentPage = Math.floor(currentIndex / itemsPerPage);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        .fp-section {
          background: linear-gradient(180deg, #07070a 0%, #0d0b09 50%, #07070a 100%);
          padding: 5rem 0 6rem;
          position: relative;
          overflow: hidden;
        }

        /* Ambient gold glow */
        .fp-section::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 900px;
          height: 500px;
          background: radial-gradient(ellipse, rgba(200,168,92,0.04) 0%, transparent 70%);
          pointer-events: none;
        }

        .fp-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem;
          position: relative;
        }

        /* Section header — matches HomePage style exactly */
        .fp-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 3rem;
        }
        .fp-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.6rem;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: #c8a85c;
          margin-bottom: 0.5rem;
        }
        .fp-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 300;
          color: #f0e6c8;
          line-height: 1.1;
        }
        .fp-title strong { font-weight: 600; }

        /* Nav arrows */
        .fp-nav {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .fp-arrow {
          width: 44px;
          height: 44px;
          border: 1px solid rgba(200,168,92,0.25);
          background: rgba(200,168,92,0.05);
          color: #c8a85c;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
          border-radius: 2px;
        }
        .fp-arrow:hover:not(:disabled) {
          background: rgba(200,168,92,0.15);
          border-color: rgba(200,168,92,0.55);
        }
        .fp-arrow:disabled {
          opacity: 0.25;
          cursor: not-allowed;
        }

        /* Track */
        .fp-track-wrap {
          overflow: hidden;
          border-radius: 2px;
        }
        .fp-track {
          display: flex;
          transition: transform 0.55s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Card */
        .fp-card {
          flex-shrink: 0;
          padding: 0 0.65rem;
          box-sizing: border-box;
        }
        .fp-card-inner {
          background: #0e0c09;
          border: 1px solid rgba(200,168,92,0.1);
          border-radius: 2px;
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: border-color 0.3s ease, transform 0.3s ease;
          cursor: pointer;
        }
        .fp-card-inner:hover {
          border-color: rgba(200,168,92,0.3);
          transform: translateY(-4px);
        }

        /* Gold left accent */
        .fp-card-inner::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, transparent, #c8a85c66, transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .fp-card-inner:hover::before { opacity: 1; }

        /* Image area */
        .fp-img-wrap {
          position: relative;
          overflow: hidden;
          height: 240px;
          background: #1a1812;
        }
        .fp-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), filter 0.4s ease;
          filter: brightness(0.88);
        }
        .fp-card-inner:hover .fp-img-wrap img {
          transform: scale(1.06);
          filter: brightness(1);
        }

        /* Category badge */
        .fp-badge {
          position: absolute;
          bottom: 10px;
          left: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.55rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: #c8a85c;
          background: rgba(7,7,10,0.8);
          border: 1px solid rgba(200,168,92,0.2);
          padding: 3px 8px;
          border-radius: 1px;
        }

        /* Hover overlay with quick-add */
        .fp-overlay {
          position: absolute;
          inset: 0;
          background: rgba(7,7,10,0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .fp-card-inner:hover .fp-overlay { opacity: 1; }
        .fp-quick-add {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #07070a;
          background: #c8a85c;
          border: none;
          padding: 0.7rem 1.6rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transform: translateY(8px);
          transition: transform 0.3s ease, background 0.2s ease;
          border-radius: 1px;
        }
        .fp-card-inner:hover .fp-quick-add { transform: translateY(0); }
        .fp-quick-add:hover { background: #e8d5a0; }

        /* Card body */
        .fp-body {
          padding: 1.1rem 1.2rem 1.3rem;
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 0.55rem;
        }
        .fp-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: #f0e6c8;
          line-height: 1.3;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .fp-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          color: rgba(232,213,160,0.35);
          line-height: 1.55;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .fp-price-row {
          display: flex;
          align-items: baseline;
          gap: 0.6rem;
          margin-top: auto;
          padding-top: 0.5rem;
          border-top: 1px solid rgba(200,168,92,0.07);
        }
        .fp-price {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.3rem;
          font-weight: 600;
          color: #c8a85c;
        }
        .fp-original {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          color: rgba(200,168,92,0.3);
          text-decoration: line-through;
        }

        /* Add to cart button */
        .fp-btn {
          width: 100%;
          background: transparent;
          border: 1px solid rgba(200,168,92,0.2);
          color: #c8a85c;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          padding: 0.75rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.25s ease;
          border-radius: 1px;
          margin-top: 0.75rem;
        }
        .fp-btn:hover {
          background: rgba(200,168,92,0.1);
          border-color: rgba(200,168,92,0.45);
          color: #e8d5a0;
        }

        /* Dots */
        .fp-dots {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 2.5rem;
        }
        .fp-dot {
          height: 2px;
          border-radius: 1px;
          background: rgba(200,168,92,0.2);
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
          padding: 0;
        }
        .fp-dot.active {
          background: #c8a85c;
          width: 28px !important;
        }
      `}</style>

      <section
        className="fp-section"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <div className="fp-inner">
          {/* Header — same pattern as HomePage sections */}
          <div className="fp-header">
            <div>
              <p className="fp-label">Handpicked for You</p>
              <h2 className="fp-title">
                Featured <strong>Products</strong>
              </h2>
            </div>
            <div className="fp-nav">
              <button
                className="fp-arrow"
                onClick={prevSlide}
                disabled={currentIndex === 0}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                className="fp-arrow"
                onClick={nextSlide}
                disabled={
                  currentIndex >= featuredProducts.length - itemsPerPage
                }
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Carousel */}
          <div className="fp-track-wrap">
            <div
              className="fp-track"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
              }}
            >
              {featuredProducts.map((product) => (
                <div
                  key={product._id}
                  className="fp-card"
                  style={{ width: `${100 / itemsPerPage}%` }}
                >
                  <div className="fp-card-inner">
                    {/* Image */}
                    <div className="fp-img-wrap">
                      <img
                        src={product.image}
                        alt={product.name}
                        onError={(e) => {
                          e.target.src =
                            "https://placehold.co/400x300?text=No+Image";
                        }}
                      />
                      <span className="fp-badge">{product.category}</span>
                      <div className="fp-overlay">
                        <button
                          className="fp-quick-add"
                          onClick={() => addToCart(product)}
                        >
                          <ShoppingCart size={13} />
                          Quick Add
                        </button>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="fp-body">
                      <h3 className="fp-name">{product.name}</h3>
                      {product.description && (
                        <p className="fp-desc">{product.description}</p>
                      )}
                      <div className="fp-price-row">
                        <span className="fp-price">
                          {formatPrice(product.price)}
                        </span>
                        {product.originalPrice &&
                          product.originalPrice > product.price && (
                            <span className="fp-original">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                      </div>
                      <button
                        className="fp-btn"
                        onClick={() => addToCart(product)}
                      >
                        <ShoppingCart size={13} />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="fp-dots">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                className={`fp-dot ${i === currentPage ? "active" : ""}`}
                style={{ width: i === currentPage ? 28 : 12 }}
                onClick={() => setCurrentIndex(i * itemsPerPage)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturedProducts;
