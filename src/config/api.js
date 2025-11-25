// API Configuration for Freshers Application
// Backend: users-microservice running on port 8081

const API_BASE_URL = 'http://localhost:8081';
const ITEMS_BASE_URL = 'http://localhost:8082'; // Your colleague's items microservice

export const API_ENDPOINTS = {
    // Users Microservice APIs
    REGISTER: `${API_BASE_URL}/users/register`,
    LOGIN: `${API_BASE_URL}/users/login`,
    UPDATE_PASSWORD: `${API_BASE_URL}/users/password`,
    GET_ALL_USERS: `${API_BASE_URL}/users`,

    // Items Microservice APIs (Your colleague's service)
    ITEMS_BASE: ITEMS_BASE_URL,
    GET_ALL_ITEMS: `${ITEMS_BASE_URL}/items`,
    GET_ITEM_BY_ID: (id) => `${ITEMS_BASE_URL}/items/${id}`,
    CREATE_ITEM: `${ITEMS_BASE_URL}/items`,
    UPDATE_ITEM: (id) => `${ITEMS_BASE_URL}/items/${id}`,
    DELETE_ITEM: (id) => `${ITEMS_BASE_URL}/items/${id}`,
};

export default API_BASE_URL;