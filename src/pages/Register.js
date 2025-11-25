import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaUserPlus, FaInfoCircle } from 'react-icons/fa';
import { GiOrange } from 'react-icons/gi';
import axios from 'axios';
import { API_ENDPOINTS } from '../config/api';

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'USER'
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

        // Validation
        if (!formData.name || !formData.email || !formData.password) {
            setError('All fields are required');
            return;
        }

        if (formData.name.length < 3) {
            setError('Name must be at least 3 characters');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid email address');
            return;
        }

        setLoading(true);

        try {
            const userData = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: 'USER'
            };

            const response = await axios.post(API_ENDPOINTS.REGISTER, userData);

            console.log('Registration successful:', response.data);

            alert('🎉 Registration successful! Welcome to Freshers. Please login to continue.');
            navigate('/login');

        } catch (err) {
            console.error('Registration error:', err);
            if (err.response) {
                if (err.response.status === 409) {
                    setError('Email already registered. Please use a different email or login.');
                } else {
                    setError(err.response.data.message || 'Registration failed. Please try again.');
                }
            } else {
                setError('Unable to connect to server. Please ensure the backend is running on port 8081.');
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
                    <h2>Join Freshers</h2>
                    <p>Start your fresh journey with us</p>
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
                            <label htmlFor="name" className="form-label">
                                <FaUser style={{marginRight: '0.5rem'}} />
                                Full Name *
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email" className="form-label">
                                <FaEnvelope style={{marginRight: '0.5rem'}} />
                                Email Address *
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
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password" className="form-label">
                                <FaLock style={{marginRight: '0.5rem'}} />
                                Password *
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Minimum 6 characters"
                                required
                            />
                            <small style={{color: 'var(--text-tertiary)', fontSize: '0.8125rem'}}>
                                Must be at least 6 characters long
                            </small>
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirmPassword" className="form-label">
                                <FaLock style={{marginRight: '0.5rem'}} />
                                Confirm Password *
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Re-enter your password"
                                required
                            />
                        </div>

                        <div className="alert alert-info">
                            <FaInfoCircle style={{flexShrink: 0}} />
                            <span>You will be registered as a <strong>Customer</strong></span>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-auth"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm"></span>
                                    Creating Account...
                                </>
                            ) : (
                                <>
                                    <FaUserPlus />
                                    Create Account
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="auth-footer">
                    Already have an account? <Link to="/login">Sign In</Link>
                </div>
            </div>
        </div>
    );
}

export default Register;