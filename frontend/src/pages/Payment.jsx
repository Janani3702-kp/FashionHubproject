import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Add CSS animation for slide-in effect
const styles = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;


const Payment = ({ cartItems, setCartItems }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { placeOrder } = useProducts();
    const [selectedMethod, setSelectedMethod] = useState('cod');

    // UPI Payment Details State
    const [upiDetails, setUpiDetails] = useState({
        upiId: '',
        accountHolderName: '',
        accountNumber: '',
        ifscCode: ''
    });

    // Card Payment Details State
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        cardHolderName: '',
        expiryDate: '',
        cvv: ''
    });

    // Validation Errors State
    const [upiErrors, setUpiErrors] = useState({});
    const [cardErrors, setCardErrors] = useState({});
    const [isValidating, setIsValidating] = useState(false);

    console.log("Cart Items in Payment:", cartItems); // Debugging

    // If no cart items or shipping info, redirect back (security/logic check)
    if (!cartItems || cartItems.length === 0) {
        // Ideally handle this better, but for now redirect
        // return <Navigate to="/cart" /> 
    }

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    const shippingInfo = location.state?.address || {};

    // Validation Functions
    const validateUpiId = (upiId) => {
        const upiPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
        return upiPattern.test(upiId);
    };

    const validateAccountNumber = (accountNumber) => {
        return /^\d{9,16}$/.test(accountNumber);
    };

    const validateIfscCode = (ifscCode) => {
        return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscCode.toUpperCase());
    };

    const validateAccountHolderName = (name) => {
        return name.trim().length > 0 && /^[a-zA-Z\s]+$/.test(name);
    };

    // Handle UPI Input Changes
    const handleUpiInputChange = (field, value) => {
        setUpiDetails(prev => ({
            ...prev,
            [field]: value
        }));

        // Clear error for this field when user starts typing
        if (upiErrors[field]) {
            setUpiErrors(prev => ({
                ...prev,
                [field]: ''
            }));
        }
    };

    // Validate All UPI Fields
    const validateUpiDetails = () => {
        const errors = {};

        if (!upiDetails.upiId) {
            errors.upiId = 'UPI ID is required';
        } else if (!validateUpiId(upiDetails.upiId)) {
            errors.upiId = 'Invalid UPI ID format (e.g., username@paytm)';
        }

        if (!upiDetails.accountHolderName) {
            errors.accountHolderName = 'Account holder name is required';
        } else if (!validateAccountHolderName(upiDetails.accountHolderName)) {
            errors.accountHolderName = 'Name should contain only letters';
        }

        if (!upiDetails.accountNumber) {
            errors.accountNumber = 'Account number is required';
        } else if (!validateAccountNumber(upiDetails.accountNumber)) {
            errors.accountNumber = 'Account number must be 9-16 digits';
        }

        if (!upiDetails.ifscCode) {
            errors.ifscCode = 'IFSC code is required';
        } else if (!validateIfscCode(upiDetails.ifscCode)) {
            errors.ifscCode = 'Invalid IFSC code format (e.g., SBIN0001234)';
        }

        setUpiErrors(errors);
        return Object.keys(errors).length === 0;
    };

    // Card Validation Functions
    const validateCardNumber = (cardNumber) => {
        return /^\d{16}$/.test(cardNumber.replace(/\s/g, ''));
    };

    const validateCVV = (cvv) => {
        return /^\d{3,4}$/.test(cvv);
    };

    const validateExpiryDate = (expiryDate) => {
        const pattern = /^(0[1-9]|1[0-2])\/\d{2}$/;
        if (!pattern.test(expiryDate)) return false;

        const [month, year] = expiryDate.split('/');
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear() % 100;
        const currentMonth = currentDate.getMonth() + 1;

        const expYear = parseInt(year);
        const expMonth = parseInt(month);

        if (expYear < currentYear) return false;
        if (expYear === currentYear && expMonth < currentMonth) return false;

        return true;
    };

    const validateCardHolderName = (name) => {
        return name.trim().length > 0 && /^[a-zA-Z\s]+$/.test(name);
    };

    // Handle Card Input Changes
    const handleCardInputChange = (field, value) => {
        setCardDetails(prev => ({
            ...prev,
            [field]: value
        }));

        // Clear error for this field when user starts typing
        if (cardErrors[field]) {
            setCardErrors(prev => ({
                ...prev,
                [field]: ''
            }));
        }
    };

    // Validate All Card Fields
    const validateCardDetails = () => {
        const errors = {};

        if (!cardDetails.cardNumber) {
            errors.cardNumber = 'Card number is required';
        } else if (!validateCardNumber(cardDetails.cardNumber)) {
            errors.cardNumber = 'Card number must be 16 digits';
        }

        if (!cardDetails.cardHolderName) {
            errors.cardHolderName = 'Cardholder name is required';
        } else if (!validateCardHolderName(cardDetails.cardHolderName)) {
            errors.cardHolderName = 'Name should contain only letters';
        }

        if (!cardDetails.expiryDate) {
            errors.expiryDate = 'Expiry date is required';
        } else if (!validateExpiryDate(cardDetails.expiryDate)) {
            errors.expiryDate = 'Invalid expiry date (MM/YY) or card expired';
        }

        if (!cardDetails.cvv) {
            errors.cvv = 'CVV is required';
        } else if (!validateCVV(cardDetails.cvv)) {
            errors.cvv = 'CVV must be 3-4 digits';
        }

        setCardErrors(errors);
        return Object.keys(errors).length === 0;
    };



    const handlePlaceOrder = () => {
        // Validate UPI details if UPI payment method is selected
        if (selectedMethod === 'upi') {
            setIsValidating(true);

            // Simulate validation delay for better UX
            setTimeout(() => {
                const isValid = validateUpiDetails();
                setIsValidating(false);

                if (!isValid) {
                    alert("❌ Please fill all UPI details correctly to proceed with payment.");
                    return;
                }

                // If validation passes, proceed with order
                proceedWithOrder();
            }, 500);
        } else if (selectedMethod === 'card') {
            setIsValidating(true);

            // Simulate validation delay for better UX
            setTimeout(() => {
                const isValid = validateCardDetails();
                setIsValidating(false);

                if (!isValid) {
                    alert("❌ Please fill all card details correctly to proceed with payment.");
                    return;
                }

                // If validation passes, proceed with order
                proceedWithOrder();
            }, 500);
        } else {
            // For other payment methods, proceed directly
            proceedWithOrder();
        }
    };

    const proceedWithOrder = () => {
        const newOrder = {
            id: "#" + Math.floor(1000 + Math.random() * 9000),
            date: new Date().toLocaleDateString(),
            total: total,
            status: "Processing",
            items: cartItems,
            paymentMethod: selectedMethod,
            shippingAddress: shippingInfo,
            canReturn: true,
            // Include UPI details if UPI payment was selected
            ...(selectedMethod === 'upi' && {
                upiPaymentDetails: {
                    upiId: upiDetails.upiId,
                    accountHolderName: upiDetails.accountHolderName,
                    accountNumber: '****' + upiDetails.accountNumber.slice(-4), // Mask account number for security
                    ifscCode: upiDetails.ifscCode
                }
            }),
            // Include Card details if Card payment was selected
            ...(selectedMethod === 'card' && {
                cardPaymentDetails: {
                    cardHolderName: cardDetails.cardHolderName,
                    cardNumber: '****-****-****-' + cardDetails.cardNumber.slice(-4), // Mask card number for security
                    expiryDate: cardDetails.expiryDate,
                    cvv: '***' // Never store actual CVV
                }
            })
        };

        placeOrder(newOrder);
        alert("Order Placed Successfully! 🎉");
        setCartItems([]);
        navigate("/profile");
    };


    return (
        <div style={{ background: "#f8f9fa", minHeight: "100vh" }}>
            <style>{styles}</style>
            <Header />
            <div style={{ padding: "40px 20px", maxWidth: "800px", margin: "0 auto" }}>
                <h1 style={{ textAlign: "center", marginBottom: "40px", color: "#333" }}>Select Payment Method</h1>

                <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", justifyContent: "center" }}>

                    {/* Payment Methods */}
                    <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: "20px" }}>
                        {[
                            { id: "cod", name: "Cash on Delivery", icon: "💵", desc: "Pay when you receive" },
                            { id: "upi", name: "UPI (Google Pay / PhonePe)", icon: "📱", desc: "Instant bank transfer" },
                            { id: "card", name: "Credit / Debit Card", icon: "💳", desc: "Visa, Mastercard, RuPay" }
                        ].map(method => (
                            <div
                                key={method.id}
                                onClick={() => setSelectedMethod(method.id)}
                                style={{
                                    background: "#fff",
                                    padding: "20px",
                                    borderRadius: "15px",
                                    border: selectedMethod === method.id ? "2px solid #ff4d6d" : "1px solid #eee",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "20px",
                                    transition: "all 0.3s",
                                    boxShadow: selectedMethod === method.id ? "0 10px 20px rgba(255, 77, 109, 0.15)" : "0 5px 10px rgba(0,0,0,0.05)"
                                }}
                            >
                                <div style={{ fontSize: "2rem" }}>{method.icon}</div>
                                <div>
                                    <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>{method.name}</h3>
                                    <p style={{ margin: 0, color: "#777", fontSize: "0.9rem" }}>{method.desc}</p>
                                </div>
                                <div style={{ marginLeft: "auto", width: "24px", height: "24px", borderRadius: "50%", border: "2px solid #ccc", background: selectedMethod === method.id ? "#ff4d6d" : "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    {selectedMethod === method.id && <div style={{ width: "10px", height: "10px", background: "#fff", borderRadius: "50%" }}></div>}
                                </div>
                            </div>
                        ))}

                        {/* UPI Payment Details Form */}
                        {selectedMethod === 'upi' && (
                            <div style={{
                                background: "#fff",
                                padding: "30px",
                                borderRadius: "20px",
                                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                                animation: "slideIn 0.3s ease-out",
                                border: "2px solid #ff4d6d"
                            }}>
                                <h3 style={{ marginBottom: "20px", color: "#333", display: "flex", alignItems: "center", gap: "10px" }}>
                                    <span>📱</span> UPI Payment Details
                                </h3>
                                <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: "20px" }}>
                                    Please enter your bank account details to verify your payment
                                </p>

                                {/* UPI ID */}
                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
                                        UPI ID <span style={{ color: "#ff4d6d" }}>*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., yourname@paytm"
                                        value={upiDetails.upiId}
                                        onChange={(e) => handleUpiInputChange('upiId', e.target.value)}
                                        style={{
                                            width: "100%",
                                            padding: "12px 15px",
                                            border: upiErrors.upiId ? "2px solid #ff4d6d" : "1px solid #ddd",
                                            borderRadius: "10px",
                                            fontSize: "1rem",
                                            outline: "none",
                                            transition: "all 0.3s",
                                            boxSizing: "border-box"
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = "#ff4d6d"}
                                        onBlur={(e) => !upiErrors.upiId && (e.target.style.borderColor = "#ddd")}
                                    />
                                    {upiErrors.upiId && (
                                        <p style={{ color: "#ff4d6d", fontSize: "0.85rem", marginTop: "5px", display: "flex", alignItems: "center", gap: "5px" }}>
                                            <span>⚠️</span> {upiErrors.upiId}
                                        </p>
                                    )}
                                </div>

                                {/* Account Holder Name */}
                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
                                        Account Holder Name <span style={{ color: "#ff4d6d" }}>*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., John Doe"
                                        value={upiDetails.accountHolderName}
                                        onChange={(e) => handleUpiInputChange('accountHolderName', e.target.value)}
                                        style={{
                                            width: "100%",
                                            padding: "12px 15px",
                                            border: upiErrors.accountHolderName ? "2px solid #ff4d6d" : "1px solid #ddd",
                                            borderRadius: "10px",
                                            fontSize: "1rem",
                                            outline: "none",
                                            transition: "all 0.3s",
                                            boxSizing: "border-box"
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = "#ff4d6d"}
                                        onBlur={(e) => !upiErrors.accountHolderName && (e.target.style.borderColor = "#ddd")}
                                    />
                                    {upiErrors.accountHolderName && (
                                        <p style={{ color: "#ff4d6d", fontSize: "0.85rem", marginTop: "5px", display: "flex", alignItems: "center", gap: "5px" }}>
                                            <span>⚠️</span> {upiErrors.accountHolderName}
                                        </p>
                                    )}
                                </div>

                                {/* Account Number */}
                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
                                        Account Number <span style={{ color: "#ff4d6d" }}>*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., 1234567890123"
                                        value={upiDetails.accountNumber}
                                        onChange={(e) => handleUpiInputChange('accountNumber', e.target.value)}
                                        maxLength="16"
                                        style={{
                                            width: "100%",
                                            padding: "12px 15px",
                                            border: upiErrors.accountNumber ? "2px solid #ff4d6d" : "1px solid #ddd",
                                            borderRadius: "10px",
                                            fontSize: "1rem",
                                            outline: "none",
                                            transition: "all 0.3s",
                                            boxSizing: "border-box"
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = "#ff4d6d"}
                                        onBlur={(e) => !upiErrors.accountNumber && (e.target.style.borderColor = "#ddd")}
                                    />
                                    {upiErrors.accountNumber && (
                                        <p style={{ color: "#ff4d6d", fontSize: "0.85rem", marginTop: "5px", display: "flex", alignItems: "center", gap: "5px" }}>
                                            <span>⚠️</span> {upiErrors.accountNumber}
                                        </p>
                                    )}
                                </div>

                                {/* IFSC Code */}
                                <div style={{ marginBottom: "10px" }}>
                                    <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
                                        IFSC Code <span style={{ color: "#ff4d6d" }}>*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., SBIN0001234"
                                        value={upiDetails.ifscCode}
                                        onChange={(e) => handleUpiInputChange('ifscCode', e.target.value.toUpperCase())}
                                        maxLength="11"
                                        style={{
                                            width: "100%",
                                            padding: "12px 15px",
                                            border: upiErrors.ifscCode ? "2px solid #ff4d6d" : "1px solid #ddd",
                                            borderRadius: "10px",
                                            fontSize: "1rem",
                                            outline: "none",
                                            transition: "all 0.3s",
                                            boxSizing: "border-box",
                                            textTransform: "uppercase"
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = "#ff4d6d"}
                                        onBlur={(e) => !upiErrors.ifscCode && (e.target.style.borderColor = "#ddd")}
                                    />
                                    {upiErrors.ifscCode && (
                                        <p style={{ color: "#ff4d6d", fontSize: "0.85rem", marginTop: "5px", display: "flex", alignItems: "center", gap: "5px" }}>
                                            <span>⚠️</span> {upiErrors.ifscCode}
                                        </p>
                                    )}
                                </div>

                                <div style={{
                                    marginTop: "20px",
                                    padding: "15px",
                                    background: "linear-gradient(135deg, #e3f2fd, #f3e5f5)",
                                    borderRadius: "10px",
                                    fontSize: "0.85rem",
                                    color: "#555"
                                }}>
                                    <p style={{ margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
                                        <span>🔒</span> Your payment details are secure and encrypted
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Card Payment Details Form */}
                        {selectedMethod === 'card' && (
                            <div style={{
                                background: "#fff",
                                padding: "30px",
                                borderRadius: "20px",
                                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                                animation: "slideIn 0.3s ease-out",
                                border: "2px solid #ff4d6d"
                            }}>
                                <h3 style={{ marginBottom: "20px", color: "#333", display: "flex", alignItems: "center", gap: "10px" }}>
                                    <span>💳</span> Card Payment Details
                                </h3>
                                <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: "20px" }}>
                                    Please enter your card details to complete the payment
                                </p>

                                {/* Card Number */}
                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
                                        Card Number <span style={{ color: "#ff4d6d" }}>*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="1234 5678 9012 3456"
                                        value={cardDetails.cardNumber}
                                        onChange={(e) => {
                                            const value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
                                            if (value.length <= 16) {
                                                handleCardInputChange('cardNumber', value);
                                            }
                                        }}
                                        style={{
                                            width: "100%",
                                            padding: "12px 15px",
                                            border: cardErrors.cardNumber ? "2px solid #ff4d6d" : "1px solid #ddd",
                                            borderRadius: "10px",
                                            fontSize: "1rem",
                                            outline: "none",
                                            transition: "all 0.3s",
                                            boxSizing: "border-box",
                                            letterSpacing: "2px"
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = "#ff4d6d"}
                                        onBlur={(e) => !cardErrors.cardNumber && (e.target.style.borderColor = "#ddd")}
                                    />
                                    {cardErrors.cardNumber && (
                                        <p style={{ color: "#ff4d6d", fontSize: "0.85rem", marginTop: "5px", display: "flex", alignItems: "center", gap: "5px" }}>
                                            <span>⚠️</span> {cardErrors.cardNumber}
                                        </p>
                                    )}
                                </div>

                                {/* Cardholder Name */}
                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
                                        Cardholder Name <span style={{ color: "#ff4d6d" }}>*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., JOHN DOE"
                                        value={cardDetails.cardHolderName}
                                        onChange={(e) => handleCardInputChange('cardHolderName', e.target.value.toUpperCase())}
                                        style={{
                                            width: "100%",
                                            padding: "12px 15px",
                                            border: cardErrors.cardHolderName ? "2px solid #ff4d6d" : "1px solid #ddd",
                                            borderRadius: "10px",
                                            fontSize: "1rem",
                                            outline: "none",
                                            transition: "all 0.3s",
                                            boxSizing: "border-box",
                                            textTransform: "uppercase"
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = "#ff4d6d"}
                                        onBlur={(e) => !cardErrors.cardHolderName && (e.target.style.borderColor = "#ddd")}
                                    />
                                    {cardErrors.cardHolderName && (
                                        <p style={{ color: "#ff4d6d", fontSize: "0.85rem", marginTop: "5px", display: "flex", alignItems: "center", gap: "5px" }}>
                                            <span>⚠️</span> {cardErrors.cardHolderName}
                                        </p>
                                    )}
                                </div>

                                {/* Expiry Date and CVV in a row */}
                                <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
                                    {/* Expiry Date */}
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
                                            Expiry Date <span style={{ color: "#ff4d6d" }}>*</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="MM/YY"
                                            value={cardDetails.expiryDate}
                                            onChange={(e) => {
                                                let value = e.target.value.replace(/\D/g, '');
                                                if (value.length >= 2) {
                                                    value = value.slice(0, 2) + '/' + value.slice(2, 4);
                                                }
                                                if (value.length <= 5) {
                                                    handleCardInputChange('expiryDate', value);
                                                }
                                            }}
                                            maxLength="5"
                                            style={{
                                                width: "100%",
                                                padding: "12px 15px",
                                                border: cardErrors.expiryDate ? "2px solid #ff4d6d" : "1px solid #ddd",
                                                borderRadius: "10px",
                                                fontSize: "1rem",
                                                outline: "none",
                                                transition: "all 0.3s",
                                                boxSizing: "border-box"
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = "#ff4d6d"}
                                            onBlur={(e) => !cardErrors.expiryDate && (e.target.style.borderColor = "#ddd")}
                                        />
                                        {cardErrors.expiryDate && (
                                            <p style={{ color: "#ff4d6d", fontSize: "0.85rem", marginTop: "5px", display: "flex", alignItems: "center", gap: "5px" }}>
                                                <span>⚠️</span> {cardErrors.expiryDate}
                                            </p>
                                        )}
                                    </div>

                                    {/* CVV */}
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
                                            CVV <span style={{ color: "#ff4d6d" }}>*</span>
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="123"
                                            value={cardDetails.cvv}
                                            onChange={(e) => {
                                                const value = e.target.value.replace(/\D/g, '');
                                                if (value.length <= 4) {
                                                    handleCardInputChange('cvv', value);
                                                }
                                            }}
                                            maxLength="4"
                                            style={{
                                                width: "100%",
                                                padding: "12px 15px",
                                                border: cardErrors.cvv ? "2px solid #ff4d6d" : "1px solid #ddd",
                                                borderRadius: "10px",
                                                fontSize: "1rem",
                                                outline: "none",
                                                transition: "all 0.3s",
                                                boxSizing: "border-box"
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = "#ff4d6d"}
                                            onBlur={(e) => !cardErrors.cvv && (e.target.style.borderColor = "#ddd")}
                                        />
                                        {cardErrors.cvv && (
                                            <p style={{ color: "#ff4d6d", fontSize: "0.85rem", marginTop: "5px", display: "flex", alignItems: "center", gap: "5px" }}>
                                                <span>⚠️</span> {cardErrors.cvv}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div style={{
                                    marginTop: "20px",
                                    padding: "15px",
                                    background: "linear-gradient(135deg, #e3f2fd, #f3e5f5)",
                                    borderRadius: "10px",
                                    fontSize: "0.85rem",
                                    color: "#555"
                                }}>
                                    <p style={{ margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
                                        <span>🔒</span> Your card details are secure and encrypted
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Summary */}
                    <div style={{ flex: "1 1 300px", background: "#fff", padding: "30px", borderRadius: "20px", height: "fit-content", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
                        <h3 style={{ marginBottom: "20px" }}>Order Summary</h3>
                        <div style={{ marginBottom: "20px", fontSize: "0.9rem", color: "#555" }}>
                            <p><strong>Shipping to:</strong></p>
                            <p>{shippingInfo.name || "User"}</p>
                            <p>{shippingInfo.address || "123 Street"}</p>
                            <p>{shippingInfo.city || "City"}, {shippingInfo.zip || "000000"}</p>
                        </div>
                        <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "20px 0" }} />
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                            <span>Items ({cartItems.length})</span>
                            <span>₹{total}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                            <span>Delivery</span>
                            <span style={{ color: "#28a745" }}>FREE</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "1.2rem", marginBottom: "30px", color: "#333" }}>
                            <span>Total Payable</span>
                            <span>₹{total}</span>
                        </div>


                        <button
                            onClick={handlePlaceOrder}
                            disabled={isValidating}
                            style={{
                                width: "100%",
                                padding: "15px",
                                background: isValidating
                                    ? "linear-gradient(135deg, #ccc, #ddd)"
                                    : "linear-gradient(135deg, #ff4d6d, #ff758f)",
                                color: "#fff",
                                border: "none",
                                borderRadius: "12px",
                                fontSize: "1.1rem",
                                fontWeight: "bold",
                                cursor: isValidating ? "not-allowed" : "pointer",
                                boxShadow: isValidating
                                    ? "none"
                                    : "0 10px 20px rgba(255, 77, 109, 0.4)",
                                transition: "transform 0.2s",
                                opacity: isValidating ? 0.7 : 1
                            }}
                        >
                            {isValidating ? "Validating Payment... ⏳" : "Confirm Order"}
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Payment;
