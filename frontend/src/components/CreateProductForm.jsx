import { useState } from "react";
import {
  PlusCircle,
  Upload,
  Loader,
  X,
  ImagePlus,
  ChevronDown,
} from "lucide-react";

const categories = [
  "jeans",
  "t-shirts",
  "shoes",
  "glasses",
  "jackets",
  "suits",
  "bags",
  "hoodie",
  "traditional",
];

const SIZE_OPTIONS = {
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
  jeans: ["28", "30", "32", "34", "36", "38", "40"],
  suits: ["36", "38", "40", "42", "44", "46"],
  hoodie: ["XS", "S", "M", "L", "XL", "XXL"],
  traditional: ["XS", "S", "M", "L", "XL", "XXL", "Free Size"],
  glasses: [],
  bags: [],
};

// ← Use separate border properties instead of shorthand `border`
const inputStyle = {
  width: "100%",
  background: "#f9fafb",
  borderWidth: "1.5px",
  borderStyle: "solid",
  borderColor: "#e5e7eb",
  borderRadius: 10,
  padding: "10px 14px",
  fontSize: 14,
  color: "#111827",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "'DM Sans', sans-serif",
  transition: "border-color 0.2s",
};

const labelStyle = {
  display: "block",
  fontSize: 13,
  fontWeight: 600,
  color: "#374151",
  marginBottom: 6,
  fontFamily: "'DM Sans', sans-serif",
};

const CreateProductForm = ({ onCreateProduct, loading }) => {
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    images: [],
    availableSizes: [],
  });
  const [activeInputs, setActiveInputs] = useState({});

  const handleFocus = (name) =>
    setActiveInputs((p) => ({ ...p, [name]: true }));
  const handleBlur = (name) =>
    setActiveInputs((p) => ({ ...p, [name]: false }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onCreateProduct(newProduct);
      setNewProduct({
        name: "",
        description: "",
        price: "",
        category: "",
        image: "",
        images: [],
        availableSizes: [],
      });
    } catch {
      console.log("error creating product");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () =>
      setNewProduct((p) => ({ ...p, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleMultipleImages = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct((p) => ({
          ...p,
          images: p.images.length < 5 ? [...p.images, reader.result] : p.images,
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeExtraImage = (idx) => {
    setNewProduct((p) => ({
      ...p,
      images: p.images.filter((_, i) => i !== idx),
    }));
  };

  const toggleSize = (sz) => {
    setNewProduct((p) => ({
      ...p,
      availableSizes: p.availableSizes.includes(sz)
        ? p.availableSizes.filter((s) => s !== sz)
        : [...p.availableSizes, sz],
    }));
  };

  const sizeOptions = newProduct.category
    ? SIZE_OPTIONS[newProduct.category] || []
    : [];
  const showSizes = sizeOptions.length > 0;

  // ← Now only overrides borderColor, no conflict with shorthand
  const focusStyle = (name) =>
    activeInputs[name]
      ? { ...inputStyle, borderColor: "#10b981", background: "#fff" }
      : inputStyle;

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        padding: 32,
        maxWidth: 540,
        margin: "0 auto",
        boxShadow:
          "0 8px 40px rgba(16,185,129,0.10), 0 2px 12px rgba(0,0,0,0.06)",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#f0fdf4",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div style={{ marginBottom: 28 }}>
        <h2
          style={{ fontSize: 22, fontWeight: 800, color: "#111827", margin: 0 }}
        >
          Add New Product
        </h2>
        <p style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>
          Fill in the details to list a new product
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 18 }}
      >
        {/* Name */}
        <div>
          <label style={labelStyle}>Product Name *</label>
          <input
            type="text"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
            onFocus={() => handleFocus("name")}
            onBlur={() => handleBlur("name")}
            style={focusStyle("name")}
            placeholder="e.g. Premium Cotton Kurta"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label style={labelStyle}>Description *</label>
          <textarea
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
            onFocus={() => handleFocus("desc")}
            onBlur={() => handleBlur("desc")}
            rows={3}
            style={{ ...focusStyle("desc"), resize: "vertical" }}
            placeholder="Describe the product..."
            required
          />
        </div>

        {/* Price */}
        <div>
          <label style={labelStyle}>Price (₹) *</label>
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#6b7280",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              ₹
            </span>
            <input
              type="number"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
              onFocus={() => handleFocus("price")}
              onBlur={() => handleBlur("price")}
              style={{ ...focusStyle("price"), paddingLeft: 28 }}
              placeholder="0.00"
              step="0.01"
              required
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label style={labelStyle}>Category *</label>
          <div style={{ position: "relative" }}>
            <select
              value={newProduct.category}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  category: e.target.value,
                  availableSizes: [],
                })
              }
              style={{
                ...focusStyle("cat"),
                appearance: "none",
                paddingRight: 36,
                cursor: "pointer",
              }}
              onFocus={() => handleFocus("cat")}
              onBlur={() => handleBlur("cat")}
              required
            >
              <option value="">Select a category</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              style={{
                position: "absolute",
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#9ca3af",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>

        {/* Size options */}
        {showSizes && (
          <div>
            <label style={labelStyle}>Available Sizes</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {sizeOptions.map((sz) => {
                const selected = newProduct.availableSizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSize(sz)}
                    style={{
                      padding: "5px 12px",
                      borderRadius: 8,
                      borderWidth: selected ? "2px" : "1.5px",
                      borderStyle: "solid",
                      borderColor: selected ? "#10b981" : "#e5e7eb",
                      background: selected ? "#f0fdf4" : "#fff",
                      color: selected ? "#059669" : "#6b7280",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main image */}
        <div>
          <label style={labelStyle}>Main Product Image *</label>
          <input
            type="file"
            id="mainImage"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
          <label
            htmlFor="mainImage"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "#f9fafb",
              borderWidth: "1.5px",
              borderStyle: "dashed",
              borderColor: "#d1d5db",
              borderRadius: 10,
              padding: "12px 16px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {newProduct.image ? (
              <>
                <img
                  src={newProduct.image}
                  alt="preview"
                  style={{
                    width: 48,
                    height: 48,
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />
                <span
                  style={{ fontSize: 13, color: "#059669", fontWeight: 600 }}
                >
                  ✓ Image selected — click to change
                </span>
              </>
            ) : (
              <>
                <Upload size={18} color="#9ca3af" />
                <span style={{ fontSize: 13, color: "#6b7280" }}>
                  Click to upload main image
                </span>
              </>
            )}
          </label>
        </div>

        {/* Additional images */}
        <div>
          <label style={labelStyle}>
            Additional Views{" "}
            <span style={{ color: "#9ca3af", fontWeight: 400, marginLeft: 6 }}>
              ({newProduct.images.length}/5)
            </span>
          </label>
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            {newProduct.images.map((img, i) => (
              <div key={i} style={{ position: "relative" }}>
                <img
                  src={img}
                  alt=""
                  style={{
                    width: 60,
                    height: 60,
                    objectFit: "cover",
                    borderRadius: 10,
                    borderWidth: "1.5px",
                    borderStyle: "solid",
                    borderColor: "#e5e7eb",
                  }}
                />
                <button
                  type="button"
                  onClick={() => removeExtraImage(i)}
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -6,
                    background: "#ef4444",
                    border: "none",
                    borderRadius: "50%",
                    width: 20,
                    height: 20,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <X size={11} color="#fff" />
                </button>
              </div>
            ))}
            {newProduct.images.length < 5 && (
              <>
                <input
                  type="file"
                  id="extraImages"
                  accept="image/*"
                  multiple
                  onChange={handleMultipleImages}
                  style={{ display: "none" }}
                />
                <label
                  htmlFor="extraImages"
                  style={{
                    width: 60,
                    height: 60,
                    borderWidth: "1.5px",
                    borderStyle: "dashed",
                    borderColor: "#d1d5db",
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    background: "#f9fafb",
                  }}
                >
                  <ImagePlus size={20} color="#9ca3af" />
                </label>
              </>
            )}
          </div>
          <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 6 }}>
            Add up to 5 additional product views (front, back, detail, etc.)
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "13px 0",
            background: loading
              ? "#d1fae5"
              : "linear-gradient(135deg, #10b981, #0d9488)",
            color: loading ? "#6b7280" : "#fff",
            border: "none",
            borderRadius: 12,
            fontWeight: 700,
            fontSize: 15,
            cursor: loading ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            boxShadow: loading ? "none" : "0 4px 16px rgba(16,185,129,0.35)",
            transition: "all 0.2s",
            marginTop: 8,
          }}
        >
          {loading ? (
            <>
              <Loader
                size={17}
                style={{ animation: "spin 1s linear infinite" }}
              />
              Creating Product...
            </>
          ) : (
            <>
              <PlusCircle size={17} />
              Create Product
            </>
          )}
        </button>
      </form>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default CreateProductForm;
