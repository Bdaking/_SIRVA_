import { Link } from "react-router-dom";

const CategoryItem = ({ category }) => {
  return (
    <div
      className="relative overflow-hidden h-96 w-full group"
      style={{
        borderRadius: 2,
        background: "#0e0c09",
      }}
    >
      <Link
        to={"/category" + category.href}
        style={{ display: "block", width: "100%", height: "100%" }}
      >
        <div
          className="w-full h-full cursor-pointer"
          style={{ position: "relative" }}
        >
          {/* Base image */}
          <img
            src={category.imageUrl}
            alt={category.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
            style={{ filter: "brightness(0.55) saturate(0.75)" }}
          />

          {/* Gradient overlays */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(7,7,10,0.92) 0%, rgba(7,7,10,0.2) 55%, transparent 100%)",
              zIndex: 1,
            }}
          />
          <div
            className="group-hover:opacity-100"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(135deg, rgba(200,168,92,0.06) 0%, transparent 60%)",
              opacity: 0,
              transition: "opacity 0.5s ease",
              zIndex: 2,
            }}
          />

          {/* Top-right label */}
          <div
            style={{
              position: "absolute",
              top: "1rem",
              right: "1rem",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.55rem",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "rgba(200,168,92,0.7)",
              background: "rgba(7,7,10,0.55)",
              padding: "0.28rem 0.6rem",
              backdropFilter: "blur(4px)",
              zIndex: 3,
            }}
          >
            Shop
          </div>

          {/* Bottom content */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "1.5rem",
              zIndex: 3,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.58rem",
                  letterSpacing: "0.4em",
                  textTransform: "uppercase",
                  color: "rgba(200,168,92,0.6)",
                  marginBottom: "0.4rem",
                }}
              >
                Collection
              </p>
              <h3
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "1.8rem",
                  letterSpacing: "0.1em",
                  color: "#f0e6c8",
                  lineHeight: 1,
                  margin: 0,
                }}
              >
                {category.name}
              </h3>
            </div>
            {/* Arrow box */}
            <div
              className="group-hover:opacity-100 group-hover:translate-y-0"
              style={{
                width: 36,
                height: 36,
                border: "1px solid rgba(200,168,92,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#c8a85c",
                fontSize: "1rem",
                opacity: 0,
                transform: "translateY(6px)",
                transition: "all 0.3s ease",
                flexShrink: 0,
                background: "transparent",
              }}
            >
              →
            </div>
          </div>

          {/* Gold border reveal on hover */}
          <div
            className="group-hover:opacity-100"
            style={{
              position: "absolute",
              inset: 0,
              border: "1px solid rgba(200,168,92,0.18)",
              opacity: 0,
              transition: "opacity 0.4s ease",
              zIndex: 3,
              pointerEvents: "none",
            }}
          />
        </div>
      </Link>
    </div>
  );
};

export default CategoryItem;
