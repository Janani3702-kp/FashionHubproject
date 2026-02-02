import React from 'react';

const Footer = () => {
  return (
    <footer
      style={{
        background: 'linear-gradient(135deg, #111, #1c1c1c)',
        color: '#ccc',
        padding: '40px 20px 20px',
        marginTop: '40px'
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: 'auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '30px'
        }}
      >
        {/* Brand */}
        <div>
          <h2 style={{ color: '#ff4d6d', marginBottom: '10px' }}>
            FashionHub
          </h2>
          <p style={{ fontSize: '14px', lineHeight: '1.7' }}>
            Discover trendy, stylish and affordable fashion for everyone.
            Designed with ❤️ for modern shoppers.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 style={{ color: '#fff', marginBottom: '12px' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
            <li><a href="/" style={linkStyle}>Home</a></li>
            <li><a href="/cart" style={linkStyle}>Cart</a></li>
            <li><a href="/login" style={linkStyle}>Login</a></li>
            <li><a href="/admin" style={linkStyle}>Admin</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 style={{ color: '#fff', marginBottom: '12px' }}>Contact</h3>
          <p>Email: support@fashionhub.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: India</p>
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          textAlign: 'center',
          marginTop: '30px',
          paddingTop: '15px',
          borderTop: '1px solid #333',
          fontSize: '14px'
        }}
      >
        © 2025 <span style={{ color: '#ff4d6d' }}>FashionHub</span>. All Rights Reserved.
      </div>
    </footer>
  );
};

const linkStyle = {
  color: '#ccc',
  textDecoration: 'none',
  transition: 'color 0.3s'
};

export default Footer;
