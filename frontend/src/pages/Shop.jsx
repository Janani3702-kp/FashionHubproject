import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import OfferBanner from '../components/OfferBanner';
import { useProducts } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

const Shop = ({ cartItems, setCartItems }) => {
    const navigate = useNavigate();
    const { products } = useProducts();
    const [filter, setFilter] = useState("All");

    const categories = ["All", ...new Set(products.map(p => p.category).filter(Boolean))];

    const filteredProducts = filter === "All"
        ? products
        : products.filter(p => p.category === filter);

    const addToCart = (product) => {
        setCartItems([...cartItems, product]);
        navigate("/cart");
    };

    return (
        <>
            <OfferBanner />
            <Header />

            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>
                <h1 style={{ textAlign: "center", marginBottom: "40px", fontSize: "2.5rem" }}>Shop Collection</h1>

                {/* Filter */}
                <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginBottom: "40px", flexWrap: "wrap" }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            style={{
                                padding: "8px 20px",
                                borderRadius: "20px",
                                border: filter === cat ? "none" : "1px solid #ddd",
                                background: filter === cat ? "#ff4d6d" : "transparent",
                                color: filter === cat ? "#fff" : "#333",
                                cursor: "pointer",
                                transition: "all 0.3s"
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "30px", justifyContent: "center" }}>
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} addToCart={addToCart} />
                    ))}
                </div>
            </div>

            <Footer />
        </>
    );
};

export default Shop;
