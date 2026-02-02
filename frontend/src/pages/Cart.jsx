import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import OfferBanner from "../components/OfferBanner";

const Cart = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * (item.qty || 1),
    0
  );

  const totalOriginal = cartItems.reduce(
    (sum, item) => sum + (item.originalPrice || item.price) * (item.qty || 1),
    0
  );

  const savings = totalOriginal - total;

  const removeItem = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
  };

  const updateQty = (index, qty) => {
    const updated = [...cartItems];
    updated[index].qty = qty;
    setCartItems(updated);
  };

  return (
    <>
      <OfferBanner />
      <Header />
      <div style={pageStyle}>
        {/* ANIMATED OVERLAY */}
        <div style={overlayStyle}></div>

        <div style={contentWrap}>
          <h2 style={titleStyle}>🛍️ Your Fashion Cart</h2>

          {cartItems.length === 0 ? (
            <div style={emptyCart}>
              <h3>Your cart feels lonely 💔</h3>
              <button onClick={() => navigate("/shop")} style={shopBtn}>
                Explore Collection
              </button>
            </div>
          ) : (
            <div style={cartLayout}>
              {/* CART ITEMS */}
              <div style={{ flex: 2 }}>
                {cartItems.map((item, index) => (
                  <div key={index} style={cartCard}>
                    <img src={item.image} alt={item.name} style={imgStyle} />

                    <div style={{ flex: 1 }}>
                      <h3>{item.name}</h3>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                        <p style={priceStyle}>₹{item.price}</p>
                        {item.originalPrice && (
                          <p style={{ textDecoration: "line-through", color: "#888", fontSize: "0.9rem" }}>₹{item.originalPrice}</p>
                        )}
                        {item.discount && (
                          <span style={{ color: "#28a745", fontWeight: "bold", fontSize: "0.8rem" }}>{item.discount}</span>
                        )}
                      </div>
                      {item.isFreeDelivery && (
                        <span style={{ fontSize: "0.8rem", color: "#155724", background: "#d4edda", padding: "2px 6px", borderRadius: "5px" }}>Free Delivery</span>
                      )}

                      <div style={qtyRow}>
                        <span>Qty</span>
                        <input
                          type="number"
                          min="1"
                          value={item.qty || 1}
                          onChange={(e) =>
                            updateQty(index, Number(e.target.value))
                          }
                          style={qtyInput}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => removeItem(index)}
                      style={removeBtn}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              {/* SUMMARY */}
              <div style={summaryCard}>
                <h3>Order Summary</h3>
                <hr />

                <div style={summaryRow}>
                  <span>Items ({cartItems.length})</span>
                  <span>₹{totalOriginal}</span>
                </div>

                {savings > 0 && (
                  <div style={{ ...summaryRow, color: "#28a745" }}>
                    <span>Savings</span>
                    <span>- ₹{savings}</span>
                  </div>
                )}

                <div style={summaryRow}>
                  <span>Delivery</span>
                  <span>{total > 999 ? "FREE" : "₹50"}</span>
                </div>

                <hr />
                <div style={{ ...summaryRow, fontSize: "1.2rem" }}>
                  <span>Total</span>
                  <span>₹{total > 999 ? total : total + 50}</span>
                </div>

                <button onClick={() => navigate("/checkout")} style={checkoutBtn}>Checkout ✨</button>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

/* ================== STYLES ================== */

const pageStyle = {
  minHeight: "80vh",
  fontFamily: "Poppins, sans-serif",
  background: "#f4f4f4",
  position: "relative",
  overflow: "hidden",
  paddingBottom: "50px"
};

const overlayStyle = {
  position: "absolute",
  inset: 0,
  zIndex: 0,
};

const contentWrap = {
  position: "relative",
  zIndex: 2,
  maxWidth: "1200px",
  margin: "auto",
  padding: "40px",
};

const titleStyle = {
  color: "#333",
  fontSize: "2.5rem",
  marginBottom: "30px",
  textAlign: "center"
};

const cartLayout = {
  display: "flex",
  gap: "30px",
  flexWrap: "wrap",
  justifyContent: "center"
};

const cartCard = {
  display: "flex",
  gap: "20px",
  background: "#fff",
  padding: "20px",
  borderRadius: "15px",
  marginBottom: "20px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
  alignItems: "center"
};

const imgStyle = {
  width: "100px",
  height: "100px",
  borderRadius: "10px",
  objectFit: "cover",
};

const priceStyle = {
  color: "#111",
  fontSize: "18px",
  fontWeight: "600",
};

const qtyRow = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "10px",
};

const qtyInput = {
  width: "60px",
  padding: "6px",
  borderRadius: "10px",
  border: "1px solid #ccc",
};

const removeBtn = {
  background: "#ff4d6d",
  color: "#fff",
  border: "none",
  borderRadius: "50%",
  width: "30px",
  height: "30px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const summaryCard = {
  flex: "1 1 300px",
  background: "#fff",
  padding: "30px",
  borderRadius: "20px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  height: "fit-content",
  maxWidth: "400px"
};

const summaryRow = {
  display: "flex",
  justifyContent: "space-between",
  margin: "12px 0",
  fontWeight: "500",
  fontSize: "0.95rem"
};

const checkoutBtn = {
  width: "100%",
  padding: "15px",
  marginTop: "20px",
  borderRadius: "12px",
  border: "none",
  background: "#111",
  color: "#fff",
  fontSize: "1rem",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "background 0.3s"
};

const emptyCart = {
  background: "#fff",
  padding: "60px",
  borderRadius: "20px",
  textAlign: "center",
  boxShadow: "0 15px 30px rgba(0,0,0,0.05)"
};

const shopBtn = {
  marginTop: "20px",
  padding: "12px 30px",
  borderRadius: "25px",
  background: "#ff4d6d",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  fontSize: "1rem",
  fontWeight: "bold"
};

export default Cart;
