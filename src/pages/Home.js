import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaLeaf, FaBolt, FaShieldAlt, FaHeart, FaMobileAlt, FaStar, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { GiOrange, GiStrawberry, GiTropicalFish } from 'react-icons/gi';
import { isAuthenticated } from '../utils/auth';

/**
 * HOME PAGE
 *
 * "View Details" buttons redirect to Items Microservice
 * Images from Unsplash (free stock photos)
 */

function Home() {
    const navigate = useNavigate();

    /**
     * NAVIGATE TO ITEMS MICROSERVICE
     *
     * When user clicks "View Details" or "Browse Menu"
     * Same window navigation
     */
    const handleViewMenu = () => {
        window.location.href = 'http://localhost:3001';
    };

    return (
        <div>
            {/* HERO SECTION */}
            <section className="hero-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 hero-content">
                            <h1>Welcome to Freshers</h1>
                            <p className="lead">
                                Your premium destination for handcrafted fresh juices and milkshakes.
                                Made with 100% natural ingredients, delivering pure goodness in every sip.
                            </p>
                            <div className="hero-badges">
                                <span className="hero-badge">
                                    <FaCheckCircle />
                                    100% Natural
                                </span>
                                <span className="hero-badge">
                                    <FaCheckCircle />
                                    Fresh Daily
                                </span>
                                <span className="hero-badge">
                                    <FaCheckCircle />
                                    No Preservatives
                                </span>
                            </div>
                            <div className="hero-buttons">
                                <button
                                    className="btn btn-primary-custom btn-lg"
                                    onClick={handleViewMenu}
                                >
                                    Browse Menu
                                    <FaArrowRight />
                                </button>
                                {!isAuthenticated() && (
                                    <Link to="/register">
                                        <button className="btn btn-outline-custom btn-lg">
                                            Join Now
                                        </button>
                                    </Link>
                                )}
                            </div>
                        </div>
                        <div className="col-lg-6 hero-image">
                            {/* Image from Unsplash - Fresh juice with fruits */}
                            <img
                                src="https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&h=600&fit=crop"
                                alt="Fresh Juice"
                                className="img-fluid"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Why Choose Freshers?</h2>
                        <p className="section-subtitle">
                            Premium quality, exceptional taste, powered by cutting-edge technology
                        </p>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="card-professional">
                                <div className="card-icon">
                                    <FaLeaf />
                                </div>
                                <h3>Premium Ingredients</h3>
                                <p>
                                    We source only the finest, freshest fruits. Every drink is
                                    crafted with exceptional care and quality standards.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card-professional">
                                <div className="card-icon">
                                    <FaBolt />
                                </div>
                                <h3>Quick Service</h3>
                                <p>
                                    Order online and enjoy fast preparation. Your favorite
                                    drinks ready when you need them.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card-professional">
                                <div className="card-icon">
                                    <FaShieldAlt />
                                </div>
                                <h3>Secure Platform</h3>
                                <p>
                                    Enterprise-grade security with Spring Boot microservices
                                    architecture. Your data is always protected.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card-professional">
                                <div className="card-icon">
                                    <FaHeart />
                                </div>
                                <h3>Health First</h3>
                                <p>
                                    No added sugars, preservatives, or artificial colors.
                                    Pure nutrition in every refreshing sip.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card-professional">
                                <div className="card-icon">
                                    <FaMobileAlt />
                                </div>
                                <h3>Mobile Friendly</h3>
                                <p>
                                    Seamless experience across all devices. Order from
                                    anywhere, anytime with ease.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card-professional">
                                <div className="card-icon">
                                    <FaStar />
                                </div>
                                <h3>Customer Favorite</h3>
                                <p>
                                    Trusted by thousands of satisfied customers. Join our
                                    growing community today.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PRODUCT SHOWCASE */}
            <section className="section" style={{background: 'var(--bg-primary)'}}>
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Our Bestsellers</h2>
                        <p className="section-subtitle">
                            Handcrafted with love, delivered with care
                        </p>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="product-card">
                                <div className="product-image-wrapper">
                                    {/* Orange Juice image from Unsplash */}
                                    <img
                                        src="https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop"
                                        alt="Orange Juice"
                                        className="product-image"
                                    />
                                </div>
                                <div className="product-info">
                                    <h4>
                                        <GiOrange style={{color: 'var(--primary)', marginRight: '0.5rem'}} />
                                        Fresh Orange Juice
                                    </h4>
                                    <p>
                                        Squeezed daily from premium Valencia oranges. Packed with
                                        vitamin C and natural sweetness for a perfect start to your day.
                                    </p>
                                    <button
                                        className="btn btn-primary-custom w-100"
                                        onClick={handleViewMenu}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="product-card">
                                <div className="product-image-wrapper">
                                    {/* Strawberry Milkshake image from Unsplash */}
                                    <img
                                        src="https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop"
                                        alt="Strawberry Milkshake"
                                        className="product-image"
                                    />
                                </div>
                                <div className="product-info">
                                    <h4>
                                        <GiStrawberry style={{color: '#E74C3C', marginRight: '0.5rem'}} />
                                        Strawberry Delight
                                    </h4>
                                    <p>
                                        Creamy milkshake blended with fresh strawberries. Rich, smooth,
                                        and absolutely irresistible. A customer favorite!
                                    </p>
                                    <button
                                        className="btn btn-primary-custom w-100"
                                        onClick={handleViewMenu}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="product-card">
                                <div className="product-image-wrapper">
                                    {/* Mango Juice image from Unsplash */}
                                    <img
                                        src="https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&h=300&fit=crop"
                                        alt="Mango Juice"
                                        className="product-image"
                                    />
                                </div>
                                <div className="product-info">
                                    <h4>
                                        <GiTropicalFish style={{color: '#FFC107', marginRight: '0.5rem'}} />
                                        Tropical Mango
                                    </h4>
                                    <p>
                                        Sweet and refreshing mango juice from the finest tropical
                                        mangoes. Pure bliss in every sip!
                                    </p>
                                    <button
                                        className="btn btn-primary-custom w-100"
                                        onClick={handleViewMenu}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA SECTION */}
            <section className="section" style={{background: 'var(--bg-tertiary)'}}>
                <div className="container text-center">
                    <h2 className="section-title mb-3">
                        Ready to Experience Freshness?
                    </h2>
                    <p className="section-subtitle mb-4">
                        Join thousands of satisfied customers enjoying our fresh goodness daily
                    </p>
                    <div className="d-flex gap-3 justify-content-center flex-wrap">
                        <button
                            className="btn btn-primary-custom btn-lg"
                            onClick={handleViewMenu}
                        >
                            View Our Menu
                            <FaArrowRight />
                        </button>
                        {!isAuthenticated() && (
                            <Link to="/register">
                                <button className="btn btn-secondary-custom btn-lg">
                                    Create Account
                                </button>
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="footer">
                <div className="container">
                    <h3>
                        <GiOrange style={{fontSize: '2rem', marginRight: '0.5rem'}} />
                        Freshers
                    </h3>
                    <p>Premium Fresh Juice & Milkshake Company</p>
                    <p>&copy; 2025 Freshers</p>

                </div>
            </footer>
        </div>
    );
}

export default Home;