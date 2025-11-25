import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaSignInAlt, FaInfoCircle } from 'react-icons/fa';
import { GiOrange } from 'react-icons/gi';
import axios from 'axios';

/**
 * LOGIN PAGE
 *
 * localStorage CODE LOCATION:
 * - Line 85: localStorage.setItem('token', token)
 * - Line 86: localStorage.setItem('user', JSON.stringify(currentUser))
 *
 * This stores user data that ALL microservices can access!
 */

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.email || !formData.password) {
            setError('Please enter both email and password');
            return;
        }

        setLoading(true);

        try {
            console.log('📤 Logging in...');

            // STEP 1: Login API call
            const response = await axios.post('http://localhost:8081/users/login', {
                email: formData.email,
                password: formData.password
            });

            console.log('✅ Login response:', response.data);
            const token = response.data;

            if (token && token !== 'Invalid credentials') {
                // STEP 2: Get all users to find current user details
                const usersResponse = await axios.get('http://localhost:8081/users');
                const currentUser = usersResponse.data.find(u => u.email === formData.email);

                if (currentUser) {
                    console.log('✅ User details:', currentUser);

                    // ═══════════════════════════════════════════════════
                    // 🔥 CRITICAL: STORE IN localStorage
                    // ═══════════════════════════════════════════════════
                    // This makes user data available to ALL frontends!
                    // Your colleagues on port 3001 and 3002 can read this!

                    localStorage.setItem('token', token);
                    localStorage.setItem('user', JSON.stringify(currentUser));

                    console.log('✅ Stored in localStorage:');
                    console.log('   Token:', token);
                    console.log('   User:', currentUser);

                    // ═══════════════════════════════════════════════════
                    // Now localStorage contains:
                    // {
                    //   token: "Login successful",
                    //   user: {
                    //     id: 1,
                    //     name: "John Doe",
                    //     email: "john@email.com",
                    //     role: "USER"
                    //   }
                    // }
                    // ═══════════════════════════════════════════════════

                    alert(`🎉 Welcome back, ${currentUser.name}!`);

                    // Redirect based on role
                    if (currentUser.role === 'ADMIN') {
                        navigate('/admin/users');
                    } else {
                        navigate('/');
                    }
                } else {
                    setError('Unable to fetch user details');
                }
            } else {
                setError('Invalid email or password');
            }
        } catch (err) {
            console.error('❌ Login error:', err);

            if (err.response) {
                setError('Invalid email or password');
            } else {
                setError('Unable to connect to server. Is backend running on port 8081?');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-icon">
                        <GiOrange />
                    </div>
                    <h2>Welcome Back!</h2>
                    <p>Login to order fresh juices & milkshakes</p>
                </div>

                <div className="auth-body">
                    {error && (
                        <div className="alert alert-danger">
                            <FaInfoCircle style={{flexShrink: 0}} />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="email" className="form-label">
                                <FaEnvelope style={{marginRight: '0.5rem'}} />
                                Email Address
                            </label>
                            <input
                                type="email"
                                className="form-control"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                required
                                autoComplete="email"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password" className="form-label">
                                <FaLock style={{marginRight: '0.5rem'}} />
                                Password
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                required
                                autoComplete="current-password"
                            />
                        </div>

                        <div className="form-group text-end">
                            <Link
                                to="/forgot-password"
                                style={{
                                    color: 'var(--primary)',
                                    textDecoration: 'none',
                                    fontWeight: 600,
                                    fontSize: '0.875rem'
                                }}
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-auth"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm"></span>
                                    Signing In...
                                </>
                            ) : (
                                <>
                                    <FaSignInAlt />
                                    Sign In
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="auth-footer">
                    Don't have an account? <Link to="/register">Create Account</Link>
                </div>
            </div>
        </div>
    );
}

export default Login;