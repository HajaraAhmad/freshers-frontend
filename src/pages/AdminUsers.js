import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUsers, FaCrown, FaUserFriends, FaSync, FaSearch, FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
import axios from 'axios';
import { API_ENDPOINTS } from '../config/api';
import { isAdmin } from '../utils/auth';

function AdminUsers() {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (!isAdmin()) {
            alert('❌ Access Denied: Admin privileges required');
            navigate('/');
            return;
        }

        fetchUsers();
    }, [navigate]);

    const fetchUsers = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await axios.get(API_ENDPOINTS.GET_ALL_USERS);
            console.log('Users fetched:', response.data);
            setUsers(response.data);
        } catch (err) {
            console.error('Error fetching users:', err);
            setError('Failed to load users. Please ensure backend is running on port 8081.');
        } finally {
            setLoading(false);
        }
    };

    const filteredUsers = users.filter(user =>
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalUsers = users.length;
    const adminCount = users.filter(u => u.role === 'ADMIN').length;
    const userCount = users.filter(u => u.role === 'USER').length;

    return (
        <div className="admin-container">
            <div className="container">
                {/* HEADER */}
                <div className="admin-header">
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                        <div>
                            <h1>
                                <FaUsers style={{marginRight: '0.75rem'}} />
                                Admin Dashboard
                            </h1>
                            <p className="mb-0" style={{opacity: 0.9}}>
                                Manage Freshers customers and team members
                            </p>
                        </div>
                        <button
                            className="btn btn-primary-custom"
                            onClick={fetchUsers}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm"></span>
                                    Loading...
                                </>
                            ) : (
                                <>
                                    <FaSync />
                                    Refresh Data
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* ERROR ALERT */}
                {error && (
                    <div className="alert alert-danger">
                        <FaInfoCircle style={{flexShrink: 0}} />
                        <div>
                            <div>{error}</div>
                            <button
                                className="btn btn-sm btn-outline-danger mt-2"
                                onClick={fetchUsers}
                            >
                                Retry Connection
                            </button>
                        </div>
                    </div>
                )}

                {/* STATISTICS */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon">
                            <FaUsers />
                        </div>
                        <div className="stat-value">{totalUsers}</div>
                        <div className="stat-label">Total Users</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">
                            <FaCrown style={{color: '#FFD700'}} />
                        </div>
                        <div className="stat-value" style={{color: '#FFD700'}}>{adminCount}</div>
                        <div className="stat-label">Administrators</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">
                            <FaUserFriends style={{color: 'var(--secondary)'}} />
                        </div>
                        <div className="stat-value" style={{color: 'var(--secondary)'}}>{userCount}</div>
                        <div className="stat-label">Customers</div>
                    </div>
                </div>

                {/* USERS TABLE */}
                <div className="table-container">
                    <div className="mb-4">
                        <div className="row align-items-center g-3">
                            <div className="col-md-6">
                                <h4 className="mb-0" style={{fontWeight: 700}}>
                                    All Registered Users
                                    <span className="badge bg-gradient text-white ms-2" style={{fontSize: '0.875rem'}}>
                                        {filteredUsers.length}
                                    </span>
                                </h4>
                            </div>
                            <div className="col-md-6">
                                <div style={{position: 'relative'}}>
                                    <FaSearch style={{
                                        position: 'absolute',
                                        left: '1rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: 'var(--text-tertiary)'
                                    }} />
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Search by name, email, or role..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        style={{paddingLeft: '2.5rem'}}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border" role="status" style={{
                                color: 'var(--primary)',
                                width: '3rem',
                                height: '3rem'
                            }}>
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <p className="mt-3 text-muted" style={{fontWeight: 600}}>
                                Loading customer data...
                            </p>
                        </div>
                    ) : filteredUsers.length === 0 ? (
                        <div className="text-center py-5">
                            <FaUsers style={{fontSize: '4rem', color: 'var(--text-tertiary)', opacity: 0.3}} />
                            <h5 className="mt-3 text-muted">
                                {searchTerm ? 'No users found matching your search' : 'No users registered yet'}
                            </h5>
                            {searchTerm && (
                                <button
                                    className="btn btn-outline-custom mt-3"
                                    onClick={() => setSearchTerm('')}
                                >
                                    Clear Search
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Customer</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.map((user) => (
                                        <tr key={user.id}>
                                            <td>
                                                <strong style={{color: 'var(--primary)'}}>#{user.id}</strong>
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="user-avatar">
                                                        {user.name?.charAt(0).toUpperCase() || 'U'}
                                                    </div>
                                                    <strong style={{color: 'var(--text-primary)'}}>{user.name}</strong>
                                                </div>
                                            </td>
                                            <td style={{color: 'var(--text-secondary)'}}>
                                                {user.email}
                                            </td>
                                            <td>
                                                <span className={`badge ${user.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}`}>
                                                    {user.role === 'ADMIN' ? <><FaCrown /> ADMIN</> : <><FaUserFriends /> CUSTOMER</>}
                                                </span>
                                            </td>
                                            <td>
                                                <span className="badge" style={{background: 'var(--success)', color: 'white'}}>
                                                    <FaCheckCircle /> Active
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* INFO MESSAGE */}
                {!loading && users.length > 0 && (
                    <div className="alert alert-info mt-4">
                        <FaInfoCircle style={{flexShrink: 0}} />
                        <div>
                            <strong>Note:</strong> Admin accounts can only be created by database administrators.
                            Public registration is limited to customer accounts for security purposes.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminUsers;