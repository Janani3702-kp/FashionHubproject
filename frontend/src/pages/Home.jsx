import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import OfferBanner from "../components/OfferBanner";
import { useProducts } from "../context/ProductContext";

const Home = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();
  const { products } = useProducts();
  const [search, setSearch] = useState("");

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
    navigate("/cart");
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const featuredProducts = filteredProducts.slice(0, 3);

  return (
    <>
      <OfferBanner />
      <Header />

      {/* HERO */}
      <section className="hero" style={{
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        // Money Plant Background
        background: "url('https://images.unsplash.com/photo-1521334884684-d80222895322') center/cover no-repeat fixed",
        textAlign: "center",
        position: "relative"
      }}>
        {/* Overlay */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }}></div>

        <div style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "900px",
          padding: "40px",
          background: "rgba(255, 255, 255, 0.15)", // Glassmorphism
          backdropFilter: "blur(5px)",
          borderRadius: "30px",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "#fff",
          margin: "20px"
        }}>
          <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", marginBottom: "15px", fontWeight: "800", textShadow: "0 5px 15px rgba(0,0,0,0.3)" }}>
            Fashion That Speaks
          </h2>
          <p style={{ fontSize: "1.3rem", marginBottom: "30px", fontWeight: "300" }}>
            Discover the latest trends with our exclusive collection.
          </p>

          {/* Search Bar - Made Smaller */}
          <div style={{
            display: "flex",
            background: "#fff",
            borderRadius: "50px",
            padding: "5px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            maxWidth: "400px", // Smaller width
            margin: "0 auto"
          }}>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: 1,
                border: "none",
                padding: "10px 20px",
                fontSize: "0.9rem",
                outline: "none",
                borderRadius: "50px"
              }}
            />
            <button style={{
              background: "#ff4d6d",
              color: "#fff",
              border: "none",
              padding: "8px 25px",
              borderRadius: "40px",
              fontSize: "0.9rem",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "background 0.3s"
            }}>
              Search
            </button>
          </div>
        </div>
      </section>

      {/* PRODUCTS (Features Removed as requested) */}
      <section className="products" style={{ padding: "60px 20px", maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", marginBottom: "50px", fontSize: "2.5rem", color: "#333" }}>
          {search ? `Results for "${search}"` : "Featured Collection"}
        </h2>

        {filteredProducts.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px" }}>
            {search ? filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} addToCart={addToCart} />
            )) : featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} addToCart={addToCart} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "40px", color: "#777" }}>
            <h3>No products found matching "{search}"</h3>
          </div>
        )}

        {!search && (
          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <button
              onClick={() => navigate("/shop")}
              style={{
                padding: "12px 30px",
                border: "2px solid #111",
                background: "transparent",
                color: "#111",
                borderRadius: "25px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "1rem",
                transition: "all 0.3s"
              }}
              onMouseEnter={(e) => { e.target.style.background = "#111"; e.target.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = "#111"; }}
            >
              View All Products →
            </button>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
};

export default Home;
