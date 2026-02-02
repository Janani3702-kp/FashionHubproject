import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useProducts } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
    const { addProduct } = useProducts();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        price: "",
        category: "Apparel",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
        description: "",
        discount: "",
        isFreeDelivery: true
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addProduct({
            name: form.name,
            price: Number(form.price),
            category: form.category,
            image: form.image, // In real app, this would be an upload
            description: form.description,
            discount: form.discount ? `${form.discount}% OFF` : "",
            isFreeDelivery: form.isFreeDelivery,
            rating: 4.5, // Default
            reviews: 0,
            originalPrice: Number(form.price) + (Number(form.price) * 0.2) // Logic to fake org price
        });
        alert("Product Added Successfully!");
        setForm({
            name: "", price: "", category: "Apparel", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b", description: "", discount: "", isFreeDelivery: true
        });
        navigate("/home"); // Redirect to show it worked
    };

    return (
        <>
            <Header />
            <div style={{ padding: "50px 20px", maxWidth: "800px", margin: "0 auto", minHeight: "80vh" }}>
                <h1 style={{ textAlign: "center", marginBottom: "40px", color: "#111" }}>Admin Dashboard</h1>

                <div style={{ background: "#fff", padding: "40px", borderRadius: "20px", boxShadow: "0 10px 40px rgba(0,0,0,0.1)" }}>
                    <h2 style={{ marginBottom: "20px", color: "#ff4d6d" }}>Add New Product</h2>
                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

                        <div style={inputGroup}>
                            <label>Product Name</label>
                            <input
                                type="text"
                                required
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                style={inputStyle}
                                placeholder="e.g. Summer Hat"
                            />
                        </div>

                        <div style={{ display: "flex", gap: "20px" }}>
                            <div style={{ ...inputGroup, flex: 1 }}>
                                <label>Price (₹)</label>
                                <input
                                    type="number"
                                    required
                                    value={form.price}
                                    onChange={e => setForm({ ...form, price: e.target.value })}
                                    style={inputStyle}
                                    placeholder="999"
                                />
                            </div>
                            <div style={{ ...inputGroup, flex: 1 }}>
                                <label>Category</label>
                                <select
                                    value={form.category}
                                    onChange={e => setForm({ ...form, category: e.target.value })}
                                    style={inputStyle}
                                >
                                    <option value="Apparel">Apparel</option>
                                    <option value="Footwear">Footwear</option>
                                    <option value="Accessories">Accessories</option>
                                </select>
                            </div>
                        </div>

                        <div style={inputGroup}>
                            <label>Image URL</label>
                            <input
                                type="text"
                                required
                                value={form.image}
                                onChange={e => setForm({ ...form, image: e.target.value })}
                                style={inputStyle}
                                placeholder="https://..."
                            />
                        </div>

                        <div style={{ display: "flex", gap: "20px" }}>
                            <div style={{ ...inputGroup, flex: 1 }}>
                                <label>Discount % (Optional)</label>
                                <input
                                    type="number"
                                    value={form.discount}
                                    onChange={e => setForm({ ...form, discount: e.target.value })}
                                    style={inputStyle}
                                    placeholder="20"
                                />
                            </div>
                            <div style={{ ...inputGroup, flex: 1, flexDirection: "row", alignItems: "center", gap: "10px", marginTop: "30px" }}>
                                <input
                                    type="checkbox"
                                    checked={form.isFreeDelivery}
                                    onChange={e => setForm({ ...form, isFreeDelivery: e.target.checked })}
                                    style={{ width: "20px", height: "20px" }}
                                />
                                <label style={{ margin: 0 }}>Free Delivery</label>
                            </div>
                        </div>

                        <div style={inputGroup}>
                            <label>Description</label>
                            <textarea
                                required
                                value={form.description}
                                onChange={e => setForm({ ...form, description: e.target.value })}
                                style={{ ...inputStyle, minHeight: "100px" }}
                                placeholder="Product details..."
                            />
                        </div>

                        <button type="submit" style={{
                            padding: "15px",
                            background: "linear-gradient(135deg, #ff4d6d, #ff758f)",
                            color: "#fff",
                            border: "none",
                            borderRadius: "10px",
                            fontSize: "1.1rem",
                            cursor: "pointer",
                            marginTop: "10px",
                            fontWeight: "bold"
                        }}>
                            Add Product
                        </button>

                    </form>
                </div>
            </div>
            <Footer />
        </>
    );
};

const inputGroup = {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    color: "#555",
    fontWeight: "500"
};

const inputStyle = {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "1rem",
    width: "100%"
};

export default Admin;
