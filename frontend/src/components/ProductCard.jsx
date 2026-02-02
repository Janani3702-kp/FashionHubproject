import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, addToCart }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      style={{
        flex: "1 1 250px",
        background: "#fff",
        borderRadius: "15px",
        overflow: "hidden",
        boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
        transition: "transform 0.3s, box-shadow 0.3s",
        cursor: "pointer",
        position: "relative",
        maxWidth: "350px",
        border: "1px solid #eee"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.08)";
      }}
    >
      {/* Badge */}
      {product.discount && (
        <span style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          background: "#ff4d6d",
          color: "#fff",
          padding: "5px 10px",
          borderRadius: "12px",
          fontSize: "12px",
          fontWeight: "bold",
          zIndex: 1
        }}>
          {product.discount}
        </span>
      )}

      {/* Image */}
      <div style={{ height: "250px", overflow: "hidden" }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s" }}
          onMouseEnter={(e) => e.target.style.transform = "scale(1.1)"}
          onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
        />
      </div>

      {/* Info */}
      <div style={{ padding: "15px" }}>
        <h3 style={{ fontSize: "18px", margin: "0 0 5px 0", color: "#333" }}>{product.name}</h3>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
          <span style={{ fontSize: "18px", fontWeight: "700", color: "#111" }}>₹{product.price}</span>
          {product.originalPrice && (
            <span style={{ fontSize: "14px", textDecoration: "line-through", color: "#999" }}>₹{product.originalPrice}</span>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "12px", color: product.isFreeDelivery ? "#28a745" : "#666", fontWeight: "600" }}>
            {product.isFreeDelivery ? "🚚 Free Delivery" : "+ Delivery Charges"}
          </span>
          <span style={{ color: "#ffd700", fontSize: "14px" }}>★ {product.rating}</span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          style={{
            width: "100%",
            marginTop: "15px",
            padding: "10px",
            background: "#111",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
            transition: "background 0.2s"
          }}
          onMouseEnter={(e) => e.target.style.background = "#333"}
          onMouseLeave={(e) => e.target.style.background = "#111"}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
