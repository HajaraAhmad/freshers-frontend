import axios from 'axios';
import { getToken, removeUserSession } from './auth';
<Route path="/menu" element={<Menu />} />

/**
 * AXIOS INTERCEPTOR FOR JWT
 *
 * This automatically adds the Authorization header to every API request
 * so that ALL microservices can authenticate the user
 *
 * How it works:
 * 1. User logs in → Gets JWT token
 * 2. Token stored in localStorage
 * 3. Every API call automatically includes: Authorization: Bearer <token>
 * 4. Backend validates the token
 * 5. If valid → Process request
 * 6. If invalid → Return 401 Unauthorized
 */

// Create axios instance
const apiClient = axios.create();

// Request interceptor - Adds token to every request
apiClient.interceptors.request.use(
    (config) => {
        const token = getToken();
        if (token) {
            // Add Authorization header to EVERY request
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - Handles authentication errors
apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {
            // Token expired or invalid - logout user
            removeUserSession();
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default apiClient;

/**
 * VIVA EXPLANATION:
 *
 * Q: How does session work across microservices?
 *
 * A: "I use JWT (JSON Web Tokens) with Authorization headers:
 *
 * 1. User logs in to Users Microservice
 * 2. Backend generates JWT token containing user info (id, email, role)
 * 3. Frontend stores token in localStorage
 * 4. For EVERY API request to ANY microservice, frontend includes:
 *    Authorization: Bearer <JWT_TOKEN>
 * 5. Each microservice validates the token independently
 * 6. Token contains all user info, so no database lookup needed
 *
 * This is called 'Stateless Authentication' - each microservice can verify
 * the user without talking to other services or databases."
 */