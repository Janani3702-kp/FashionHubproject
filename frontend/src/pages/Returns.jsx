import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Returns = () => {
    return (
        <>
            <Header />
            <div style={{ padding: "60px 20px", maxWidth: "800px", margin: "0 auto", lineHeight: "1.8", color: "#444" }}>
                <h1 style={{ textAlign: "center", marginBottom: "40px", color: "#ff4d6d" }}>Returns & Refunds Policy</h1>

                <section style={{ marginBottom: "30px" }}>
                    <h2>1. 30-Day Return Policy</h2>
                    <p>We want you to be completely happy with your purchase. If you are not satisfied, you can return regular items within 30 days of delivery.</p>
                </section>

                <section style={{ marginBottom: "30px" }}>
                    <h2>2. Conditions for Returns</h2>
                    <ul>
                        <li>Items must be unused and in original packaging.</li>
                        <li>Tags must be intact.</li>
                        <li>Proof of purchase (Order ID) is required.</li>
                    </ul>
                </section>

                <section style={{ marginBottom: "30px" }}>
                    <h2>3. Non-Returnable Items</h2>
                    <p>Accessories like earrings and undergarments are non-returnable for hygiene reasons, unless defective.</p>
                </section>

                <section style={{ marginBottom: "30px" }}>
                    <h2>4. How to Initiate a Return</h2>
                    <p>Go to your <strong>Profile &gt; Order History</strong> and click the "Return Item" button next to your eligible order.</p>
                </section>

                <div style={{ textAlign: "center", marginTop: "50px" }}>
                    <p>Need help?</p>
                    <button style={{ padding: "10px 20px", background: "#111", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>Contact Support</button>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Returns;
