import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

const ProductDetails = ({ cartItems, setCartItems }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products } = useProducts();
    const product = products.find((p) => p.id === parseInt(id));

    const [selectedSize, setSelectedSize] = useState(null);
    const [pincode, setPincode] = useState("");
    const [checkStatus, setCheckStatus] = useState(null);
    const [userRating, setUserRating] = useState(0);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => setLoaded(true), []);

    if (!product) return <div>Loading...</div>;

    const sizeOptions = {
        "Apparel": ["S", "M", "L", "XL", "XXL"],
        "Footwear": [8, 10, 12, 24, 28]
    };

    const availableSizes = sizeOptions[product.category];

    const addToCart = () => {
        if (!selectedSize && availableSizes) {
            alert("Please select a size first!");
            return;
        }
        setCartItems([...cartItems, { ...product, size: selectedSize }]);
        navigate("/cart");
    };

    const handleBuyNow = () => {
        if (!selectedSize && availableSizes) {
            alert("Please select a size first!");
            return;
        }
        setCartItems([{ ...product, size: selectedSize }]);
        navigate("/checkout");
    };

    const checkDelivery = () => {
        if (pincode.length === 6) {
            setCheckStatus("available");
        } else {
            setCheckStatus("unavailable");
        }
    };

    return (
        <div style={{
            // 2D Colour Background with Gradient
            background: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)",
            minHeight: "100vh",
            paddingBottom: "80px",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.6s ease"
        }}>
            <Header />

            <div style={{
                maxWidth: "600px",
                margin: "20px auto",
                background: "rgba(255, 255, 255, 0.9)", // Glass effect
                backdropFilter: "blur(10px)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
                borderRadius: "20px",
                overflow: "hidden",
                transform: loaded ? "translateY(0)" : "translateY(30px)",
                transition: "transform 0.6s ease",
                border: "1px solid rgba(255,255,255,0.5)"
            }}>

                {/* IMAGE with Attraction Lines */}
                <div style={{ position: "relative", padding: "10px" }}>
                    <div style={{
                        position: "relative",
                        borderRadius: "15px",
                        overflow: "hidden",
                        boxShadow: "0 10px 30px rgba(255, 77, 109, 0.3)" // Glowing shadow
                    }}>
                        <img src={product.image} alt={product.name} style={{ width: "100%", height: "480px", objectFit: "cover" }} />

                        {/* AI Badge */}


                        <div style={{ position: "absolute", bottom: "15px", right: "15px", background: "rgba(255,255,255,0.9)", padding: "5px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold", color: "#333" }}>
                            1/4 Photos
                        </div>
                    </div>
                </div>

                {/* AI INSIGHT SECTION */}
                <div style={{ padding: "0 20px", marginTop: "10px" }}>
                    <div style={{
                        background: "linear-gradient(90deg, #111, #333)",
                        color: "#fff",
                        padding: "10px 15px",
                        borderRadius: "10px",
                        fontSize: "0.9rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        borderLeft: "4px solid #00f2ff"
                    }}>
                        <span style={{ fontSize: "1.2rem" }}>✨</span>
                        <div>
                            <strong style={{ color: "#00f2ff", display: "block", fontSize: "0.75rem", letterSpacing: "1px" }}>AI STYLE ANALYSIS</strong>
                            "Perfect match for current seasonal trends. 98% Popularity Score."
                        </div>
                    </div>
                </div>

                {/* INFO SECTION */}
                <div style={{ padding: "20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                        <div>
                            <h2 style={{ fontSize: "1.5rem", color: "#111", marginBottom: "5px", fontWeight: "700", letterSpacing: "-0.5px" }}>{product.name}</h2>
                            <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                                <span style={{ fontSize: "2rem", fontWeight: "800", color: "#ff4d6d" }}>₹{product.price}</span>
                                {product.originalPrice && (
                                    <span style={{ textDecoration: "line-through", color: "#999", fontSize: "1rem" }}>₹{product.originalPrice}</span>
                                )}
                            </div>
                            {product.discount && (
                                <span style={{
                                    background: "#d4edda",
                                    color: "#155724",
                                    padding: "2px 8px",
                                    borderRadius: "5px",
                                    fontSize: "0.8rem",
                                    fontWeight: "bold",
                                    display: "inline-block",
                                    marginTop: "5px"
                                }}>
                                    {product.discount} Discount Applied
                                </span>
                            )}
                        </div>
                        <div style={ratingBadge}>
                            {product.rating} ★
                            <div style={{ borderLeft: "1px solid rgba(255,255,255,0.4)", paddingLeft: "8px", marginLeft: "8px", fontSize: "11px", fontWeight: "normal" }}>
                                {product.reviews}
                            </div>
                        </div>
                    </div>
                </div>

                <hr style={{ border: "none", height: "1px", background: "#eee", margin: "0 20px" }} />

                {/* SIZE SELECTOR */}
                {availableSizes && (
                    <div style={{ padding: "20px" }}>
                        <h3 style={{ fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px", color: "#888", marginBottom: "15px" }}>Select Size</h3>
                        <div style={{ display: "flex", gap: "15px" }}>
                            {availableSizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    style={{
                                        width: "50px",
                                        height: "50px",
                                        borderRadius: "15px", // Modern squircle
                                        border: selectedSize === size ? "2px solid #ff4d6d" : "1px solid #ddd",
                                        background: selectedSize === size ? "#ff4d6d" : "#fff",
                                        color: selectedSize === size ? "#fff" : "#333",
                                        fontWeight: "bold",
                                        fontSize: "1rem",
                                        cursor: "pointer",
                                        transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                                        transform: selectedSize === size ? "scale(1.1) translateY(-5px)" : "scale(1)",
                                        boxShadow: selectedSize === size ? "0 10px 20px rgba(255, 77, 109, 0.3)" : "none"
                                    }}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* DELIVERY CHECK */}
                <div style={{ padding: "0 20px 20px" }}>
                    <div style={{ background: "#f9f9f9", padding: "15px", borderRadius: "15px" }}>
                        <h3 style={{ fontSize: "0.9rem", color: "#555", marginBottom: "10px" }}>Check Delivery</h3>
                        <div style={{ display: "flex", background: "#fff", borderRadius: "10px", border: "1px solid #eee", overflow: "hidden" }}>
                            <input
                                type="text"
                                placeholder="Enter Pincode"
                                maxLength="6"
                                value={pincode}
                                onChange={(e) => setPincode(e.target.value)}
                                style={{ flex: 1, border: "none", outline: "none", fontSize: "1rem", padding: "12px" }}
                            />
                            <button
                                onClick={checkDelivery}
                                style={{ color: "#ff4d6d", fontWeight: "bold", background: "#fff", border: "none", cursor: "pointer", padding: "0 20px" }}
                            >
                                CHECK
                            </button>
                        </div>
                        {checkStatus === "available" && <p style={{ color: "#28a745", fontSize: "0.85rem", marginTop: "8px", display: "flex", alignItems: "center", gap: "5px" }}>✅ FAST Delivery Available</p>}
                        {checkStatus === "unavailable" && <p style={{ color: "red", fontSize: "0.85rem", marginTop: "8px" }}>❌ Not available in this area</p>}
                    </div>
                </div>

                {/* PAYMENT OPTIONS - NEW */}
                <div style={{ padding: "0 20px 20px" }}>
                    <h3 style={{ fontSize: "0.9rem", color: "#666", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "1px" }}>Payment Options</h3>
                    <div style={{ background: "#fff", borderRadius: "15px", padding: "15px", border: "1px solid #f0f0f0" }}>
                        {[
                            { name: "Cash On Delivery", available: true },
                            { name: "UPI (GPay/PhonePe)", available: true },
                            { name: "Credit/Debit Card", available: true }
                        ].map((opt, idx) => (
                            <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: idx === 2 ? 0 : "15px", borderBottom: idx === 2 ? "none" : "1px solid #f9f9f9", paddingBottom: idx === 2 ? 0 : "10px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                    <div style={{ width: "20px", height: "20px", borderRadius: "50%", border: "2px solid #28a745", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <div style={{ width: "10px", height: "10px", background: "#28a745", borderRadius: "50%" }}></div>
                                    </div>
                                    <span style={{ fontSize: "0.95rem", fontWeight: "500", color: "#333" }}>{opt.name}</span>
                                </div>
                                <span style={{ fontSize: "0.8rem", color: "#28a745", fontWeight: "bold", background: "#e8f5e9", padding: "3px 8px", borderRadius: "5px" }}>Available</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* TRUST ICONS with Attraction Lines */}
                <div style={{ padding: "20px", background: "#fff", borderTop: "1px solid #f0f0f0" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "10px" }}>
                        {[
                            { icon: "🛡️", label: "Authentic" },
                            { icon: "↩️", label: "Easy Return" },
                            { icon: "🚚", label: "Free Ship" },
                            { icon: "💳", label: "Secure Pay" }
                        ].map((item, idx) => (
                            <div key={idx} style={{
                                flex: 1,
                                textAlign: "center",
                                padding: "15px 5px",
                                border: "1px solid #f5f5f5",
                                borderRadius: "15px",
                                background: "#fff",
                                boxShadow: "0 5px 15px rgba(0,0,0,0.03)"
                            }}>
                                <div style={{ fontSize: "1.5rem", marginBottom: "5px" }}>{item.icon}</div>
                                <span style={{ fontSize: "0.7rem", fontWeight: "600", color: "#555", textTransform: "uppercase" }}>{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* INTERACTIVE RATING - Attraction */}
                <div style={{ padding: "20px 20px 120px 20px", textAlign: "center" }}>
                    <h3 style={{ fontSize: "1.2rem", marginBottom: "15px", color: "#333" }}>Love it? Rate it!</h3>
                    <div style={{ display: "inline-flex", gap: "10px", background: "#fff", padding: "10px 20px", borderRadius: "50px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <span
                                key={star}
                                style={{
                                    fontSize: "2rem",
                                    cursor: "pointer",
                                    color: star <= userRating ? "#ffd700" : "#e0e0e0",
                                    transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                                    transform: star <= userRating ? "scale(1.2)" : "scale(1)",
                                    textShadow: star <= userRating ? "0 0 10px #ffd700" : "none"
                                }}
                                onClick={() => setUserRating(star)}
                            >
                                ★
                            </span>
                        ))}
                    </div>
                </div>

            </div>

            {/* FIXED FOOTER WITH GLOWING ATTRACTION */}
            <div style={{
                position: "fixed",
                bottom: "20px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "90%",
                maxWidth: "580px",
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
                padding: "10px",
                display: "flex",
                borderRadius: "20px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
                zIndex: 100,
                border: "1px solid rgba(255,255,255,0.5)",
                animation: "slideUp 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
            }}>
                <button
                    onClick={addToCart}
                    style={{
                        flex: 1,
                        padding: "15px",
                        background: "transparent",
                        color: "#111",
                        border: "2px solid #111",
                        borderRadius: "12px",
                        marginRight: "10px",
                        fontWeight: "900",
                        cursor: "pointer",
                        textTransform: "uppercase",
                        letterSpacing: "1px"
                    }}
                >
                    Add to Cart
                </button>
                <button
                    onClick={handleBuyNow}
                    style={{
                        flex: 1.5,
                        padding: "15px",
                        background: "linear-gradient(135deg, #ff4d6d, #ff758f)",
                        color: "#fff",
                        border: "none",
                        borderRadius: "12px",
                        fontWeight: "900",
                        cursor: "pointer",
                        boxShadow: "0 0 20px rgba(255, 77, 109, 0.6)", // Glowing attraction line
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        position: "relative",
                        overflow: "hidden"
                    }}
                    className="buy-now-btn"
                >
                    <span style={{ position: "relative", zIndex: 2 }}>⚡ Buy Now</span>
                </button>
            </div>

            <style>{`
          @keyframes slideUp {
              from { transform: translate(-50%, 150%); }
              to { transform: translate(-50%, 0); }
          }
           .buy-now-btn::after {
               content: '';
               position: absolute;
               top: 0; left: -100%;
               width: 50%; height: 100%;
               background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
               animation: shine 2.5s infinite;
           }
           @keyframes shine {
               100% { left: 150%; }
           }
      `}</style>
        </div>
    );
};

const ratingBadge = {
    background: "#111",
    color: "#fff",
    padding: "5px 12px",
    borderRadius: "30px",
    display: "flex",
    alignItems: "center",
    fontWeight: "bold",
    fontSize: "0.9rem",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
};

export default ProductDetails;
