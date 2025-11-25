// Authentication Helper Functions
// Purpose: Manage user session and authentication state

// Store user data after successful login
export const setUserSession = (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
};

// Get currently logged-in user
export const getUserSession = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

// Get authentication token
export const getToken = () => {
    return localStorage.getItem('token');
};

// Logout - remove all session data
export const removeUserSession = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

// Check if user is logged in
export const isAuthenticated = () => {
    return !!getToken();
};

// Check if user is admin
export const isAdmin = () => {
    const user = getUserSession();
    return user && user.role === 'ADMIN';
};