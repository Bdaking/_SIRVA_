import CategoryItem from "../components/CategoryItem";
import { useEffect } from "react";
import { useProductStore } from "../stores/useProductStore";
import FeaturedProducts from "../components/FeaturedProducts";

const categories = [
  { href: "/jeans", name: "Jeans", imageUrl: "/jeans.jpg" },
  { href: "/t-shirts", name: "T-shirts", imageUrl: "/tshirt.jpg" },
  { href: "/shoes", name: "Shoes", imageUrl: "/shoes.jpg" },
  { href: "/glasses", name: "Glasses", imageUrl: "/Glasses.jpg" },
  { href: "/jackets", name: "Jackets", imageUrl: "/jackets.jpg" },
  { href: "/suits", name: "Suits", imageUrl: "/Blazzer.jpg" },
  { href: "/bags", name: "Bags", imageUrl: "/bag.jpg" },
  { href: "/hoodie", name: "Hoodie", imageUrl: "/Hoodie.jpg" },
  {
    href: "/traditional",
    name: "Traditional dress",
    imageUrl: "/Traditional.png",
  },
];

const HomePage = () => {
  const { fetchFeaturedProducts, products, isLoading } = useProductStore();

  useEffect(() => {
    fetchFeaturedProducts();
  }, [fetchFeaturedProducts]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        .hp-wrap {
          background: #07070a;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* ── HERO ── */
        .hp-hero {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 9rem 1.5rem 5rem;
          overflow: hidden;
        }
        .hp-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 70% 55% at 50% 45%, rgba(200,168,92,0.08) 0%, transparent 65%),
            linear-gradient(180deg, #07070a 0%, #0e0c09 50%, #07070a 100%);
          pointer-events: none;
        }
        .hp-hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(200,168,92,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,168,92,0.035) 1px, transparent 1px);
          background-size: 72px 72px;
          pointer-events: none;
        }
        .hp-hero-eyebrow {
          position: relative;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.65rem;
          font-weight: 400;
          letter-spacing: 0.5em;
          text-transform: uppercase;
          color: #c8a85c;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          animation: hpFadeUp 0.9s ease both;
        }
        .hp-hero-eyebrow::before,
        .hp-hero-eyebrow::after {
          content: '';
          width: 40px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #c8a85c55);
        }
        .hp-hero-eyebrow::after {
          background: linear-gradient(90deg, #c8a85c55, transparent);
        }
        .hp-hero-title {
          position: relative;
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3.2rem, 8vw, 6.5rem);
          line-height: 0.9;
          letter-spacing: 0.05em;
          color: #f0e6c8;
          margin-bottom: 0.4rem;
          animation: hpFadeUp 0.9s 0.1s ease both;
        }
        .hp-hero-title em {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-weight: 300;
          color: #c8a85c;
          display: block;
          font-size: 0.85em;
          letter-spacing: 0.02em;
        }
        .hp-hero-sub {
          position: relative;
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1rem, 2.2vw, 1.25rem);
          font-weight: 300;
          font-style: italic;
          letter-spacing: 0.06em;
          color: rgba(232,213,160,0.45);
          margin-top: 1.25rem;
          margin-bottom: 2.5rem;
          animation: hpFadeUp 0.9s 0.2s ease both;
        }
        .hp-scroll-line {
          position: absolute;
          bottom: 1.5rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.4rem;
        }
        .hp-scroll-line span {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.55rem;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: rgba(200,168,92,0.4);
        }
        .hp-scroll-line::after {
          content: '';
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, #c8a85c88, transparent);
          animation: hpScrollPulse 2s ease-in-out infinite;
        }
        @keyframes hpScrollPulse {
          0%,100%{opacity:0.3;transform:scaleY(0.5);transform-origin:top}
          50%{opacity:1;transform:scaleY(1)}
        }

        /* ── MARQUEE ── */
        .hp-marquee {
          background: #c8a85c;
          overflow: hidden;
          padding: 0.6rem 0;
          white-space: nowrap;
        }
        .hp-marquee-track {
          display: inline-flex;
          animation: hpMarquee 26s linear infinite;
        }
        .hp-marquee-item {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 0.85rem;
          letter-spacing: 0.3em;
          color: #07070a;
          padding: 0 2rem;
          display: inline-flex;
          align-items: center;
          gap: 2rem;
        }
        .hp-marquee-dot {
          width: 3px; height: 3px;
          border-radius: 50%;
          background: rgba(7,7,10,0.35);
          display: inline-block;
          flex-shrink: 0;
        }
        @keyframes hpMarquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        /* ── SECTION HEADER ── */
        .hp-section {
          max-width: 1280px;
          margin: 0 auto;
          padding: 5rem 2rem 4rem;
        }
        .hp-sec-head {
          margin-bottom: 2.5rem;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .hp-sec-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.6rem;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: #c8a85c;
          margin-bottom: 0.5rem;
        }
        .hp-sec-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 300;
          color: #f0e6c8;
          line-height: 1.1;
        }
        .hp-sec-title strong {
          font-weight: 600;
        }

        /* ── GOLD DIVIDER ── */
        .hp-divider {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .hp-divider::before,
        .hp-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200,168,92,0.2));
        }
        .hp-divider::after {
          background: linear-gradient(90deg, rgba(200,168,92,0.2), transparent);
        }
        .hp-diamond {
          width: 6px; height: 6px;
          border: 1px solid rgba(200,168,92,0.35);
          transform: rotate(45deg);
          background: rgba(200,168,92,0.1);
          flex-shrink: 0;
        }

        /* ── FEATURED WRAPPER ── */
        .hp-featured-wrap {
          background: linear-gradient(180deg, #07070a 0%, #0d0b09 40%, #07070a 100%);
        }

        /* ── ANIMATIONS ── */
        @keyframes hpFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="hp-wrap">
        {/* HERO */}
        <section className="hp-hero">
          <div className="hp-hero-grid" />
          <div className="hp-hero-eyebrow">New Collection 2026</div>
          <h1 className="hp-hero-title">
            SKR Urban
            <em>Fashion House</em>
          </h1>
          <p className="hp-hero-sub">
            I mawmawh tur tunlai trending deuh deuh zawng dawn ila
          </p>
          <div className="hp-scroll-line">
            <span>Scroll</span>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="hp-marquee">
          <div className="hp-marquee-track">
            {[0, 1].map((i) => (
              <span key={i} className="hp-marquee-item">
                New Arrivals <span className="hp-marquee-dot" />
                Premium Quality <span className="hp-marquee-dot" />
                Free Shipping Over ₹2000 <span className="hp-marquee-dot" />
                Exclusive Designs <span className="hp-marquee-dot" />
                SirVa Fashion House <span className="hp-marquee-dot" />
                Trending Now <span className="hp-marquee-dot" />
                Limited Edition <span className="hp-marquee-dot" />
              </span>
            ))}
          </div>
        </div>

        {/* CATEGORIES */}
        <section className="hp-section">
          <div className="hp-sec-head">
            <div>
              <p className="hp-sec-label">Shop by Category</p>
              <h2 className="hp-sec-title">
                The <strong>Collection</strong>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryItem
                category={category}
                key={category.name}
                className="w-full h-64"
              />
            ))}
          </div>
        </section>

        <div className="hp-divider">
          <div className="hp-diamond" />
        </div>

        {/* FEATURED PRODUCTS */}
        {isLoading ? (
          <div className="flex justify-center py-20 text-emerald-400">
            Loading Featured Products...
          </div>
        ) : products && products.length > 0 ? (
          <div className="hp-featured-wrap w-full overflow-hidden">
            <FeaturedProducts featuredProducts={products} />
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            No featured products available at this time.
          </div>
        )}
      </div>
    </>
  );
};

export default HomePage;
