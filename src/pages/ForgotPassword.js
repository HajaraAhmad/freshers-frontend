import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_ENDPOINTS } from '../config/api';

/**
 * FORGOT PASSWORD COMPONENT
 * Purpose: Allows users to reset their password
 *
 * Functionality:
 * 1. User enters email and new password
 * 2. Validates password requirements (length, match)
 * 3. Makes PUT request to /users/password endpoint
 * 4. Redirects to login page after successful password update
 *
 * Viva Points:
 * - Uses PUT method (not POST) for updating existing data
 * - Backend endpoint: PUT /users/password
 * - Form validation before API call
 * - Success message with auto-redirect
 */

function ForgotPassword() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
        setSuccess('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // VALIDATION
        if (!formData.email || !formData.newPassword || !formData.confirmPassword) {
            setError('All fields are required');
            return;
        }

        if (formData.newPassword !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.newPassword.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            // API CALL: PUT request to update password
            const response = await axios.put(API_ENDPOINTS.UPDATE_PASSWORD, {
                email: formData.email,
                password: formData.newPassword
            });

            console.log('Password update response:', response.data);

            setSuccess('✅ Password updated successfully! Redirecting to login...');

            // Auto-redirect after 2 seconds
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (err) {
            console.error('Password update error:', err);
            if (err.response) {
                setError(err.response.data.message || 'Failed to update password. Please verify your email.');
            } else {
                setError('Unable to connect to server. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                {/* HEADER */}
                <div className="auth-header">
                    <div className="auth-logo">🔒</div>
                    <h2>Reset Password</h2>
                    <p>Enter your email and new password</p>
                </div>

                {/* FORM BODY */}
                <div className="auth-body">
                    {/* Error Alert */}
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            ⚠️ {error}
                        </div>
                    )}

                    {/* Success Alert */}
                    {success && (
                        <div className="alert alert-success" role="alert">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Email Input */}
                        <div className="form-group">
                            <label htmlFor="email" className="form-label">Email Address</label>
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

                        {/* New Password Input */}
                        <div className="form-group">
                            <label htmlFor="newPassword" className="form-label">New Password</label>
                            <input
                                type="password"
                                className="form-control"
                                id="newPassword"
                                name="newPassword"
                                value={formData.newPassword}
                                onChange={handleChange}
                                placeholder="Enter new password"
                                required
                            />
                        </div>

                        {/* Confirm Password Input */}
                        <div className="form-group">
                            <label htmlFor="confirmPassword" className="form-label">
                                Confirm New Password
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Re-enter new password"
                                required
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="btn btn-auth"
                            disabled={loading}
                        >
                            {loading ? 'Updating... ⏳' : 'Reset Password 🔑'}
                        </button>
                    </form>
                </div>

                {/* FOOTER */}
                <div className="auth-footer">
                    Remember your password? <Link to="/login">Sign In</Link>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;