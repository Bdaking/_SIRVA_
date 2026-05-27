import { Minus, Plus, Trash2 } from "lucide-react";

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  // ✅ SAFELY BUILD IMAGES ARRAY
  const images =
    item.images?.filter(Boolean)?.length > 0
      ? item.images.filter(Boolean)
      : item.image
        ? [item.image]
        : ["/fallback-image.png"];

  const itemCategory = (item.category || "").toLowerCase();

  // ✅ Elegant size formatter
  const formatSizeDisplay = (category, size) => {
    if (!size) return null;

    if (category === "shoes" || category === "footwear") {
      return `UK ${size}`;
    }

    if (category === "glasses" || category === "eyewear") {
      return `${size} Frame`;
    }

    return size;
  };

  return (
    <div
      style={{
        background: "#0e0c09",
        border: "1px solid rgba(200,168,92,0.1)",
        borderRadius: 2,
        padding: "1.1rem 1.25rem",
        display: "flex",
        gap: "1.1rem",
        alignItems: "flex-start",
        fontFamily: "'DM Sans', sans-serif",
        transition: "border-color 0.3s ease",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.borderColor = "rgba(200,168,92,0.22)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.borderColor = "rgba(200,168,92,0.1)")
      }
    >
      {/* Decorative Gold Border */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 2,
          background:
            "linear-gradient(to bottom, transparent, #c8a85c55, transparent)",
        }}
      />

      {/* Product Image */}
      <div style={{ position: "relative", flexShrink: 0 }}>
        <img
          src={images[0]} // ✅ FIXED
          alt={item.name}
          loading="lazy"
          style={{
            width: 88,
            height: 100,
            objectFit: "cover",
            borderRadius: 2,
            background: "#1a1812",
            filter: "brightness(0.92)",
          }}
          onError={(e) => {
            // ✅ PREVENT INFINITE LOOP
            e.target.onerror = null;
            e.target.src = "/fallback-image.png";
          }}
        />

        {/* Extra Images Count */}
        {images.length > 1 && (
          <div
            style={{
              position: "absolute",
              bottom: 4,
              right: 4,
              background: "rgba(7,7,10,0.75)",
              borderRadius: 2,
              padding: "1px 5px",
              fontSize: 10,
              color: "#c8a85c",
              fontWeight: 600,
              letterSpacing: "0.05em",
            }}
          >
            +{images.length - 1}
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 8,
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.58rem",
                color: "#c8a85c",
                textTransform: "uppercase",
                letterSpacing: "0.35em",
                fontWeight: 500,
                marginBottom: 4,
                margin: "0 0 4px",
              }}
            >
              {item.category}
            </p>

            <h4
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.05rem",
                fontWeight: 600,
                color: "#f0e6c8",
                margin: 0,
                lineHeight: 1.3,
              }}
            >
              {item.name}
            </h4>

            {/* Selected Size */}
            {item.selectedSize && (
              <span
                style={{
                  display: "inline-block",
                  marginTop: 6,
                  background: "rgba(200,168,92,0.1)",
                  color: "#c8a85c",
                  borderRadius: 2,
                  padding: "2px 8px",
                  fontSize: "0.62rem",
                  fontWeight: 500,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  border: "1px solid rgba(200,168,92,0.2)",
                }}
              >
                Size: {formatSizeDisplay(itemCategory, item.selectedSize)}
              </span>
            )}
          </div>

          {/* Remove Button */}
          <button
            onClick={() => onRemove(item._id)}
            style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.15)",
              borderRadius: 2,
              width: 30,
              height: 30,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "all 0.2s ease",
            }}
          >
            <Trash2 size={13} color="#ef4444" />
          </button>
        </div>

        {/* Description */}
        {item.description && (
          <p
            style={{
              fontSize: "0.75rem",
              color: "rgba(232,213,160,0.35)",
              marginTop: 6,
              lineHeight: 1.5,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {item.description}
          </p>
        )}

        {/* Bottom Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "0.85rem",
          }}
        >
          {/* Quantity Controls */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(200,168,92,0.05)",
              border: "1px solid rgba(200,168,92,0.15)",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}
              style={{
                width: 30,
                height: 30,
                border: "none",
                background: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(200,168,92,0.6)",
              }}
            >
              <Minus size={13} />
            </button>

            <span
              style={{
                width: 32,
                textAlign: "center",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#f0e6c8",
              }}
            >
              {item.quantity}
            </span>

            <button
              onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}
              style={{
                width: 30,
                height: 30,
                border: "none",
                background: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(200,168,92,0.6)",
              }}
            >
              <Plus size={13} />
            </button>
          </div>

          {/* Price */}
          <div style={{ textAlign: "right" }}>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.2rem",
                fontWeight: 600,
                color: "#c8a85c",
                margin: 0,
              }}
            >
              ₹{(Number(item.price) * item.quantity).toLocaleString("en-IN")}
            </p>

            {item.quantity > 1 && (
              <p
                style={{
                  fontSize: "0.65rem",
                  color: "rgba(200,168,92,0.4)",
                  margin: 0,
                }}
              >
                ₹{Number(item.price).toLocaleString("en-IN")} each
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
