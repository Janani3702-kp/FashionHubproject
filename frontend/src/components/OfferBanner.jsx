import React from 'react';

const OfferBanner = () => {
    return (
        <div style={{
            background: 'linear-gradient(90deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)',
            color: '#d63384',
            textAlign: 'center',
            padding: '10px',
            fontSize: '14px',
            fontWeight: 'bold',
            letterSpacing: '1px'
        }}>
            🎉 FREE DELIVERY on orders over ₹999 | Use Code: FHUB20 for Extra 20% OFF! 🎁
        </div>
    );
};

export default OfferBanner;
