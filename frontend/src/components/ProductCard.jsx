import { useState } from "react";
import {
  ShoppingCart,
  Heart,
  Zap,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import toast from "react-hot-toast";

// ─── Size configs per category ───────────────────────────────────────────────
const SIZE_CONFIG = {
  shoes: [
    "UK 3",
    "UK 4",
    "UK 5",
    "UK 6",
    "UK 7",
    "UK 8",
    "UK 9",
    "UK 10",
    "UK 11",
    "UK 12",
  ],
  jackets: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
  "t-shirts": ["XS", "S", "M", "L", "XL", "XXL"],
  shirts: ["XS", "S", "M", "L", "XL", "XXL"],
  jeans: ["28", "30", "32", "34", "36", "38", "40"],
  suits: ["36", "38", "40", "42", "44", "46"],
  hoodie: ["XS", "S", "M", "L", "XL", "XXL"],
  traditional: ["XS", "S", "M", "L", "XL", "XXL", "Free Size"],
  glasses: ["One Size"],
  bags: ["One Size"],
  default: ["XS", "S", "M", "L", "XL", "XXL"],
};
const getSizes = (category = "") => {
  const key = category.toLowerCase();
  return SIZE_CONFIG[key] || SIZE_CONFIG.default;
};

// ─── Star rating renderer ─────────────────────────────────────────────────────
const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          style={{
            color:
              i < full ? "#f59e0b" : i === full && half ? "#f59e0b" : "#d1d5db",
            fontSize: "13px",
            opacity: i === full && half ? 0.6 : 1,
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
};

// ─── Main ProductCard ─────────────────────────────────────────────────────────
const ProductCard = ({ product, onAddToCart, user }) => {
  const images = product.images?.length > 0 ? product.images : [product.image];
  const [imgIdx, setImgIdx] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedSize, setSelectedSize] = useState(null);
  const [showSizes, setShowSizes] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const sizes = getSizes(product.category);
  const showSizeSelector = !["glasses", "bags"].includes(
    (product.category || "").toLowerCase(),
  );
  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : null;

  // 🛠️ FIX 1: Ensure size is captured correctly across different UI touchpoints
  const handleAddToCart = (e, sizeOverride) => {
    e?.stopPropagation();
    if (!user) {
      toast.error("Please login to add products to cart", { id: "login" });
      return;
    }

    const sizeToUse = sizeOverride || selectedSize;

    if (showSizeSelector && !sizeToUse) {
      setShowSizes(true);
      toast("Please select a size first!", { icon: "📏" });
      return;
    }

    if (onAddToCart) {
      // Passes the clean string straight down into useCartStore payload
      onAddToCart(product, sizeToUse);
    }
  };

  const nextImg = (e) => {
    e.stopPropagation();
    setImgIdx((p) => (p + 1) % images.length);
  };
  const prevImg = (e) => {
    e.stopPropagation();
    setImgIdx((p) => (p - 1 + images.length) % images.length);
  };

  return (
    <>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          background: "#fff",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: hovered
            ? "0 20px 60px rgba(16,185,129,0.18), 0 4px 24px rgba(0,0,0,0.10)"
            : "0 2px 12px rgba(0,0,0,0.07)",
          border: hovered ? "1.5px solid #10b981" : "1.5px solid #f0fdf4",
          transition: "all 0.3s cubic-bezier(.4,0,.2,1)",
          transform: hovered ? "translateY(-6px)" : "none",
          cursor: "pointer",
          fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
        }}
      >
        {/* Badges */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            zIndex: 10,
            display: "flex",
            gap: 6,
          }}
        >
          {product.isHot && (
            <span
              style={{
                background: "linear-gradient(135deg,#f97316,#ef4444)",
                color: "#fff",
                padding: "3px 10px",
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 3,
                boxShadow: "0 2px 8px rgba(239,68,68,0.3)",
              }}
            >
              <Zap size={11} /> HOT
            </span>
          )}
          {discount && (
            <span
              style={{
                background: "#dcfce7",
                color: "#15803d",
                padding: "3px 10px",
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Action Controls */}
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: isLiked ? "#fef2f2" : "rgba(255,255,255,0.92)",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
              transition: "all 0.2s",
              transform: isLiked ? "scale(1.15)" : "scale(1)",
            }}
          >
            <Heart
              size={17}
              fill={isLiked ? "#ef4444" : "none"}
              color={isLiked ? "#ef4444" : "#9ca3af"}
            />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewOpen(true);
            }}
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.92)",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
              transition: "all 0.2s",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "scale(1)" : "scale(0.8)",
            }}
          >
            <Eye size={17} color="#6b7280" />
          </button>
        </div>

        {/* Carousel Viewport */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 260,
            background: "#f8fafb",
            overflow: "hidden",
          }}
        >
          <img
            src={images[imgIdx]}
            alt={product.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.5s cubic-bezier(.4,0,.2,1)",
              transform: hovered ? "scale(1.07)" : "scale(1)",
            }}
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/400x300?text=No+Image";
            }}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.22) 0%, transparent 60%)",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.3s",
            }}
          />

          {images.length > 1 && hovered && (
            <>
              <button onClick={prevImg} style={arrowBtn("left")}>
                <ChevronLeft size={16} color="#fff" />
              </button>
              <button onClick={nextImg} style={arrowBtn("right")}>
                <ChevronRight size={16} color="#fff" />
              </button>
              <div
                style={{
                  position: "absolute",
                  bottom: 10,
                  left: "50%",
                  transform: "translateX(-50%)",
                  display: "flex",
                  gap: 5,
                }}
              >
                {images.map((_, i) => (
                  <div
                    key={i}
                    onClick={(e) => {
                      e.stopPropagation();
                      setImgIdx(i);
                    }}
                    style={{
                      width: i === imgIdx ? 18 : 6,
                      height: 6,
                      borderRadius: 3,
                      background:
                        i === imgIdx ? "#10b981" : "rgba(255,255,255,0.7)",
                      transition: "all 0.3s",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
            </>
          )}

          {/* Quick Add Overlay on Hover */}
          <div
            style={{
              position: "absolute",
              bottom: 14,
              left: "50%",
              transform: `translateX(-50%) translateY(${hovered ? 0 : 20}px)`,
              opacity: hovered ? 1 : 0,
              transition: "all 0.3s",
            }}
          >
            <button
              onClick={(e) => handleAddToCart(e, selectedSize)}
              style={{
                background: "rgba(255,255,255,0.96)",
                color: "#059669",
                border: "none",
                borderRadius: 30,
                padding: "7px 20px",
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
                boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                whiteSpace: "nowrap",
              }}
            >
              <ShoppingCart size={15} /> Quick Add
            </button>
          </div>
        </div>

        {/* Thumbnails strip */}
        {images.length > 1 && (
          <div
            style={{
              display: "flex",
              gap: 6,
              padding: "8px 12px 0",
              overflowX: "auto",
            }}
          >
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                onClick={(e) => {
                  e.stopPropagation();
                  setImgIdx(i);
                }}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/60?text=img";
                }}
                style={{
                  width: 44,
                  height: 44,
                  objectFit: "cover",
                  borderRadius: 8,
                  cursor: "pointer",
                  border:
                    i === imgIdx
                      ? "2px solid #10b981"
                      : "2px solid transparent",
                  opacity: i === imgIdx ? 1 : 0.65,
                  transition: "all 0.2s",
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        )}

        {/* Product Details Section */}
        <div
          style={{
            padding: "14px 16px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            flex: 1,
          }}
        >
          <div>
            <p
              style={{
                fontSize: 11,
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: 1,
                marginBottom: 3,
                fontWeight: 600,
              }}
            >
              {product.category}
            </p>
            <h3
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: "#111827",
                lineHeight: 1.4,
                margin: 0,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {product.name}
            </h3>
          </div>

          {product.rating !== undefined && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <StarRating rating={product.rating} />
              <span style={{ fontSize: 12, color: "#6b7280" }}>
                ({product.reviewCount || 0})
              </span>
            </div>
          )}

          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontSize: 20, fontWeight: 800, color: "#059669" }}>
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span
                style={{
                  fontSize: 13,
                  color: "#9ca3af",
                  textDecoration: "line-through",
                }}
              >
                ₹{Number(product.originalPrice).toLocaleString("en-IN")}
              </span>
            )}
          </div>

          {/* Embedded Size Picker */}
          {showSizeSelector && (
            <div onClick={(e) => e.stopPropagation()}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span
                  style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}
                >
                  Size{" "}
                  {selectedSize ? (
                    <span style={{ color: "#059669" }}>· {selectedSize}</span>
                  ) : (
                    ""
                  )}
                </span>
                <button
                  onClick={() => setShowSizes(!showSizes)}
                  style={{
                    fontSize: 11,
                    color: "#6b7280",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  {showSizes ? "Hide" : "Select"}
                </button>
              </div>
              {showSizes && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      style={{
                        padding: "4px 10px",
                        borderRadius: 6,
                        fontSize: 11,
                        fontWeight: 600,
                        border:
                          selectedSize === sz
                            ? "1.5px solid #059669"
                            : "1.5px solid #e5e7eb",
                        background: selectedSize === sz ? "#f0fdf4" : "#fff",
                        color: selectedSize === sz ? "#059669" : "#374151",
                        cursor: "pointer",
                        transition: "all 0.15s",
                      }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button
            onClick={(e) => handleAddToCart(e, selectedSize)}
            style={{
              marginTop: "auto",
              width: "100%",
              background: "linear-gradient(135deg, #10b981, #0d9488)",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              padding: "11px 0",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              boxShadow: "0 4px 14px rgba(16,185,129,0.35)",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow =
                "0 6px 20px rgba(16,185,129,0.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 4px 14px rgba(16,185,129,0.35)";
            }}
          >
            <ShoppingCart size={17} /> Add to Cart
          </button>
        </div>
      </div>

      {/* Quick View Popup Modal Integration */}
      {quickViewOpen && (
        <QuickViewModal
          product={product}
          images={images}
          sizes={sizes}
          showSizeSelector={showSizeSelector}
          discount={discount}
          onClose={() => setQuickViewOpen(false)}
          onAddToCart={onAddToCart} // 👑 Passes raw reference so modal handles local size calculations independently
          user={user}
        />
      )}
    </>
  );
};

const arrowBtn = (side) => ({
  position: "absolute",
  top: "50%",
  [side]: 8,
  transform: "translateY(-50%)",
  width: 30,
  height: 30,
  borderRadius: "50%",
  background: "rgba(0,0,0,0.45)",
  border: "none",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 5,
  transition: "background 0.2s",
});

// ─── Quick View Modal Component ───────────────────────────────────────────────
const QuickViewModal = ({
  product,
  images,
  sizes,
  showSizeSelector,
  discount,
  onClose,
  onAddToCart,
  user,
}) => {
  const [imgIdx, setImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);

  // 🛠️ FIX 2: Validate modal size state prior to adding to cart
  const handleModalSubmit = () => {
    if (!user) {
      toast.error("Please login to add products to cart", { id: "login" });
      return;
    }

    if (showSizeSelector && !selectedSize) {
      toast("Please select a size first!", { icon: "📏" });
      return;
    }

    if (onAddToCart) {
      onAddToCart(product, selectedSize);
    }

    toast.success(`${product.name} added to cart!`, {
      icon: "🛒",
      style: { background: "#10b981", color: "#fff" },
    });
    onClose();
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: 20,
          maxWidth: 800,
          width: "100%",
          overflow: "hidden",
          boxShadow: "0 30px 80px rgba(0,0,0,0.25)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          maxHeight: "90vh",
          overflowY: "auto",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Images Column */}
        <div style={{ background: "#f8fafb", position: "relative" }}>
          <img
            src={images[imgIdx]}
            alt={product.name}
            style={{ width: "100%", height: 400, objectFit: "cover" }}
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/400?text=No+Image";
            }}
          />
          {images.length > 1 && (
            <div
              style={{
                display: "flex",
                gap: 8,
                padding: 12,
                overflowX: "auto",
              }}
            >
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  onClick={() => setImgIdx(i)}
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/60?text=img";
                  }}
                  style={{
                    width: 56,
                    height: 56,
                    objectFit: "cover",
                    borderRadius: 8,
                    border:
                      i === imgIdx
                        ? "2px solid #10b981"
                        : "2px solid transparent",
                    cursor: "pointer",
                    opacity: i === imgIdx ? 1 : 0.6,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content Column */}
        <div
          style={{
            padding: 28,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <button
            onClick={onClose}
            style={{
              alignSelf: "flex-end",
              background: "#f3f4f6",
              border: "none",
              borderRadius: "50%",
              width: 32,
              height: 32,
              cursor: "pointer",
              fontSize: 16,
              color: "#6b7280",
            }}
          >
            ✕
          </button>

          <div>
            <p
              style={{
                fontSize: 11,
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: 1,
                fontWeight: 600,
              }}
            >
              {product.category}
            </p>
            <h2
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "#111827",
                margin: "4px 0 0",
              }}
            >
              {product.name}
            </h2>
          </div>

          {product.rating !== undefined && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <StarRating rating={product.rating} />
              <span style={{ fontSize: 12, color: "#6b7280" }}>
                ({product.reviewCount || 0} reviews)
              </span>
            </div>
          )}

          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontSize: 26, fontWeight: 800, color: "#059669" }}>
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <>
                <span
                  style={{
                    fontSize: 15,
                    color: "#9ca3af",
                    textDecoration: "line-through",
                  }}
                >
                  ₹{Number(product.originalPrice).toLocaleString("en-IN")}
                </span>
                {discount && (
                  <span
                    style={{
                      background: "#dcfce7",
                      color: "#15803d",
                      borderRadius: 20,
                      padding: "2px 10px",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {discount}% OFF
                  </span>
                )}
              </>
            )}
          </div>

          {product.description && (
            <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6 }}>
              {product.description}
            </p>
          )}

          {showSizeSelector && (
            <div>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#374151",
                  marginBottom: 8,
                }}
              >
                Select Size{" "}
                {selectedSize && (
                  <span style={{ color: "#059669" }}>· {selectedSize}</span>
                )}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    style={{
                      padding: "6px 14px",
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 600,
                      border:
                        selectedSize === sz
                          ? "2px solid #059669"
                          : "1.5px solid #e5e7eb",
                      background: selectedSize === sz ? "#f0fdf4" : "#fff",
                      color: selectedSize === sz ? "#059669" : "#374151",
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleModalSubmit}
            style={{
              background: "linear-gradient(135deg,#10b981,#0d9488)",
              color: "#fff",
              border: "none",
              borderRadius: 12,
              padding: "13px 0",
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              boxShadow: "0 4px 16px rgba(16,185,129,0.35)",
              marginTop: "auto",
            }}
          >
            <ShoppingCart size={18} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
