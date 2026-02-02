import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Checkout = ({ cartItems, setCartItems }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        address: "",
        city: "",
        zip: "",
        card: ""
    });

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Redirect to Payment page with shipping info
        navigate("/payment", { state: { address: formData } });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
            <h1 style={{ marginBottom: "30px", textAlign: "center" }}>Shipping Details</h1>

            <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ flex: "2", display: "flex", flexDirection: "column", gap: "20px" }}>
                    <h2>Contact Information</h2>
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }}
                    />
                    <input
                        type="text"
                        name="address"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }}
                    />
                    <div style={{ display: "flex", gap: "20px" }}>
                        <input
                            type="text"
                            name="city"
                            placeholder="City"
                            value={formData.city}
                            onChange={handleChange}
                            required
                            style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }}
                        />
                        <input
                            type="text"
                            name="zip"
                            placeholder="Zip Code"
                            value={formData.zip}
                            onChange={handleChange}
                            required
                            style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }}
                        />
                    </div>

                    <button
                        type="submit"
                        style={{
                            marginTop: "20px",
                            padding: "15px",
                            background: "#111",
                            color: "#fff",
                            border: "none",
                            borderRadius: "10px",
                            cursor: "pointer",
                            fontSize: "1.2rem",
                            fontWeight: "bold"
                        }}
                    >
                        Continue to Payment →
                    </button>
                </form>

                {/* Summary */}
                <div style={{ flex: "1", background: "#f9f9f9", padding: "20px", borderRadius: "10px", height: "fit-content" }}>
                    <h3>Order Summary</h3>
                    <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                        {cartItems.map((item, index) => (
                            <div key={index} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                                <img src={item.image} alt={item.name} style={{ width: "50px", height: "50px", borderRadius: "5px", objectFit: "cover" }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: "0.9rem", fontWeight: "bold" }}>{item.name}</div>
                                    <div style={{ fontSize: "0.8rem", color: "#666" }}>Size: {item.size || "N/A"}</div>
                                </div>
                                <span style={{ fontWeight: "bold" }}>₹{item.price}</span>
                            </div>
                        ))}
                        <hr style={{ margin: "15px 0" }} />
                        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "1.1rem" }}>
                            <span>Total</span>
                            <span>₹{total}</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Checkout;
