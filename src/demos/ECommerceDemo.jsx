import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Demo.css';

const ECommerceDemo = () => {
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(0);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const products = [
        {
            id: 1,
            name: "Nebula Pulse Headphones",
            price: "$299.00",
            image: "/hero_product.png",
            category: "Audio"
        },
        {
            id: 2,
            name: "Quantum Watch Series X",
            price: "$450.00",
            image: "/smart_watch.png",
            category: "Wearables"
        },
        {
            id: 3,
            name: "Cyber Lens VR",
            price: "$899.00",
            image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=400",
            category: "Reality"
        },
        {
            id: 4,
            name: "Sonic Bass Pro",
            price: "$199.00",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
            category: "Audio"
        }
    ];

    return (
        <div className="demo-container ecommerce-demo">
            {/* Mini Navbar */}
            <nav className="demo-nav glass-card">
                <div className="demo-logo gradient-text">TECHNO.SHOP</div>
                <div className={`demo-links ${isMenuOpen ? 'active' : ''}`}>
                    <a href="#featured">Featured</a>
                    <a href="#shop">Store</a>
                    <a href="#about">Innovation</a>
                </div>
                <div className="demo-actions">
                    <div className="cart-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                        <span className="cart-badge">{cartCount}</span>
                    </div>
                    <button className="demo-back-btn" onClick={() => navigate(-1)}>Exit Demo</button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="demo-hero" id="featured">
                <div className="hero-content">
                    <span className="badge">Featured Arrival</span>
                    <h1 className="demo-title">Experience <span className="gradient-text">Pure Sound</span></h1>
                    <p className="demo-subtitle">Nebula Pulse headphones redefine your auditory senses with spatial 3D audio and active noise cancellation.</p>
                    <div className="demo-hero-btns">
                        <button className="btn btn-primary" onClick={() => setCartCount(c => c + 1)}>Pre-order Now</button>
                        <button className="btn btn-outline">Exploer 3D View</button>
                    </div>
                </div>
                <div className="hero-product-display">
                    <div className="product-glow"></div>
                    <img src="/hero_product.png" alt="Nebula Pulse" className="floating-img" />
                </div>
            </section>

            {/* Product Grid */}
            <section className="demo-shop" id="shop">
                <h2 className="section-title">Latest <span className="gradient-text">Innovations</span></h2>
                <div className="demo-grid">
                    {products.map(product => (
                        <div key={product.id} className="demo-product-card glass-card">
                            <div className="product-img-wrapper">
                                <img src={product.image} alt={product.name} />
                            </div>
                            <div className="product-info">
                                <span className="product-category">{product.category}</span>
                                <h3>{product.name}</h3>
                                <div className="product-footer">
                                    <span className="price">{product.price}</span>
                                    <button className="add-btn" onClick={() => setCartCount(c => c + 1)}>+</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Innovation Section */}
            <section className="demo-footer-info" id="about">
                <div className="glass-card innovation-banner">
                    <h2>Sustainable <span className="gradient-text">Tech</span></h2>
                    <p>We combine premium aesthetics with eco-friendly engineering. Every product is 100% recyclable and powered by innovation.</p>
                </div>
            </section>
        </div>
    );
};

export default ECommerceDemo;
