import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHome, FaUtensils, FaShoppingCart, FaUserShield, FaSignOutAlt, FaSignInAlt, FaUserPlus } from 'react-icons/fa';
import { GiOrange } from 'react-icons/gi';
import { isAuthenticated, isAdmin, removeUserSession, getUserSession } from '../utils/auth';

/**
 * NAVBAR COMPONENT
 *
 * Navigation to other microservices:
 * - Line 35: Menu button → Items MS (Same window)
 * - Line 49: Cart button → Orders MS (Same window)
 */

function Navbar() {
    const navigate = useNavigate();
    const user = getUserSession();

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            removeUserSession();
            navigate('/login');
        }
    };

    /**
     * NAVIGATE TO ITEMS MICROSERVICE (Same Window)
     *
     * TODO: Change URL to match your colleague's actual frontend URL
     */
    const handleViewMenu = () => {

        // Redirect to Items frontend (SAME WINDOW)
        // TODO: Ask Colleague 1 for their frontend URL
        window.location.href = 'http://localhost:3001';
    };

    /**
     * NAVIGATE TO ORDERS MICROSERVICE (Same Window)
     *
     * TODO: Change URL to match your colleague's actual frontend URL
     */
    const handleViewCart = () => {
        if (!isAuthenticated()) {
            alert('Please login first to view cart');
            navigate('/login');
            return;
        }

        // Redirect to Orders frontend (SAME WINDOW)
        // TODO: Ask Colleague 2 for their frontend URL
        window.location.href = 'http://localhost:3002/cart';
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    <GiOrange style={{fontSize: '1.75rem'}} />
                    Freshers
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                <FaHome />
                                Home
                            </Link>
                        </li>

                        {/* Menu Link - Goes to Items Microservice */}
                        <li className="nav-item">
                            <button
                                className="nav-link btn btn-link"
                                onClick={handleViewMenu}
                                style={{
                                    border: 'none',
                                    background: 'none',
                                    cursor: 'pointer',
                                    padding: '0.5rem 1rem'
                                }}
                            >
                                <FaUtensils />
                                Menu
                            </button>
                        </li>

                        {/* Cart Link - Goes to Orders Microservice */}
                        {isAuthenticated() && (
                            <li className="nav-item">
                                <button
                                    className="nav-link btn btn-link"
                                    onClick={handleViewCart}
                                    style={{
                                        border: 'none',
                                        background: 'none',
                                        cursor: 'pointer',
                                        padding: '0.5rem 1rem'
                                    }}
                                >
                                    <FaShoppingCart />
                                    Cart
                                </button>
                            </li>
                        )}

                        {isAuthenticated() ? (
                            <>
                                {isAdmin() && (
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/admin/users">
                                            <FaUserShield />
                                            Dashboard
                                        </Link>
                                    </li>
                                )}

                                <li className="nav-item">
                                    <div className="user-welcome">
                                        <div className="user-avatar-small">
                                            {user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                        <span>{user?.name}</span>
                                    </div>
                                </li>

                                <li className="nav-item">
                                    <button
                                        className="btn btn-outline-custom"
                                        onClick={handleLogout}
                                    >
                                        <FaSignOutAlt />
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link to="/login">
                                        <button className="btn btn-outline-custom">
                                            <FaSignInAlt />
                                            Login
                                        </button>
                                    </Link>
                                </li>
                                <li className="nav-item ms-2">
                                    <Link to="/register">
                                        <button className="btn btn-primary-custom">
                                            <FaUserPlus />
                                            Join Now
                                        </button>
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;