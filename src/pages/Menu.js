import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaSpinner } from 'react-icons/fa';
import { GiOrange } from 'react-icons/gi';
import axios from 'axios';
import { isAuthenticated, getUserSession } from '../utils/auth';

/**
 * MENU PAGE
 *
 * PURPOSE:
 * - Fetch items from Items Microservice (Colleague 1)
 * - Display items beautifully
 * - Add items to cart via Orders Microservice (Colleague 2)
 *
 * WHAT THIS PAGE DOES:
 * 1. GET items from http://localhost:8082/items
 * 2. POST to cart at http://localhost:8083/cart/add
 */

function Menu() {
    const navigate = useNavigate();

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [addingToCart, setAddingToCart] = useState(null); // Track which item is being added

    useEffect(() => {
        fetchItems();
    }, []);

    /**
     * FETCH ITEMS FROM ITEMS MICROSERVICE
     *
     * Colleague 1's responsibility:
     * - Manage items database
     * - Return list of items
     *
     * Your responsibility:
     * - Call their API
     * - Display items nicely
     */
    const fetchItems = async () => {
        setLoading(true);
        setError('');

        try {
            // TODO: Change this URL to match your colleague's Items MS
            const response = await axios.get('http://localhost:8082/items');

            console.log('✅ Items fetched from Items MS:', response.data);
            setItems(response.data);

        } catch (err) {
            console.error('❌ Error fetching items:', err);
            setError('Unable to load menu. Please ensure Items Microservice is running on port 8082.');
        } finally {
            setLoading(false);
        }
    };

    /**
     * ADD TO CART
     *
     * What happens:
     * 1. Check if user is logged in
     * 2. Get user ID from localStorage (YOUR Users MS)
     * 3. Send to Orders MS (Colleague 2's cart endpoint)
     * 4. Orders MS saves to cart database
     *
     * NOTE: We're NOT creating an order yet!
     * We're just adding to cart.
     * User will checkout later from Cart page.
     */
    const handleAddToCart = async (item) => {
        console.log('🛒 Adding to cart:', item);

        // STEP 1: Check authentication
        if (!isAuthenticated()) {
            alert('Please login to add items to cart');
            navigate('/login');
            return;
        }

        // STEP 2: Get user from YOUR Users MS (via localStorage)
        const user = getUserSession();
        console.log('✅ User:', user);

        // Show loading for this specific item
        setAddingToCart(item.id);

        try {
            // STEP 3: Add to cart via Orders MS
            // TODO: Change this URL to match your colleague's Orders MS
            const response = await axios.post('http://localhost:8083/cart/add', {
                userId: user.id,        // From YOUR Users MS
                itemId: item.id,        // From Items MS
                itemName: item.name,    // For reference
                price: item.price,      // Item price
                quantity: 1,            // Default quantity
                imageUrl: item.imageUrl // For cart display
            });

            console.log('✅ Added to cart:', response.data);

            // Show success message
            alert(`✅ ${item.name} added to cart!`);

            // Optional: Show cart item count in navbar
            // You can add state management here

        } catch (err) {
            console.error('❌ Error adding to cart:', err);

            if (err.response) {
                alert(`Failed: ${err.response.data.message || 'Unable to add to cart'}`);
            } else {
                alert('Unable to connect to Orders service. Please ensure it is running on port 8083.');
            }
        } finally {
            setAddingToCart(null);
        }
    };

    // Filter items based on search
    const filteredItems = items.filter(item =>
        item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg-light)',
            paddingTop: '2rem',
            paddingBottom: '4rem'
        }}>
            <div className="container">
                {/* HEADER */}
                <div className="text-center mb-5">
                    <h1 className="section-title">
                        <GiOrange style={{color: 'var(--primary)', marginRight: '0.75rem'}} />
                        Our Fresh Menu
                    </h1>
                    <p className="section-subtitle">
                        Browse our delicious fresh juices and milkshakes
                    </p>

                    {isAuthenticated() && (
                        <p style={{color: 'var(--primary)', fontWeight: 600}}>
                            👋 Welcome, {getUserSession()?.name}! Add items to cart and checkout when ready.
                        </p>
                    )}
                </div>

                {/* SEARCH BAR */}
                <div className="row mb-4">
                    <div className="col-md-6 mx-auto">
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
                                placeholder="Search menu..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{paddingLeft: '2.5rem'}}
                            />
                        </div>
                    </div>
                </div>

                {/* QUICK LINKS */}
                {isAuthenticated() && (
                    <div className="text-center mb-4">
                        <button
                            className="btn btn-outline-custom me-2"
                            onClick={() => navigate('/cart')}
                        >
                            <FaShoppingCart /> View Cart
                        </button>
                        <button
                            className="btn btn-outline-custom"
                            onClick={() => navigate('/my-orders')}
                        >
                            📦 My Orders
                        </button>
                    </div>
                )}

                {/* ERROR MESSAGE */}
                {error && (
                    <div className="alert alert-danger">
                        {error}
                        <br />
                        <button className="btn btn-outline-danger mt-2" onClick={fetchItems}>
                            🔄 Retry
                        </button>
                    </div>
                )}

                {/* LOADING STATE */}
                {loading && (
                    <div className="text-center py-5">
                        <FaSpinner className="fa-spin" style={{fontSize: '3rem', color: 'var(--primary)'}} />
                        <p className="mt-3" style={{fontWeight: 600}}>Loading menu...</p>
                    </div>
                )}

                {/* ITEMS GRID */}
                {!loading && !error && filteredItems.length > 0 && (
                    <div className="row g-4">
                        {filteredItems.map((item) => (
                            <div key={item.id} className="col-md-4">
                                <div className="product-card">
                                    {/* Item Image */}
                                    <div className="product-image-wrapper">
                                        <img
                                            src={item.imageUrl || 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&h=300&fit=crop'}
                                            alt={item.name}
                                            className="product-image"
                                        />
                                    </div>

                                    {/* Item Details */}
                                    <div className="product-info">
                                        <h4>{item.name}</h4>
                                        <p>{item.description || 'Fresh and delicious'}</p>

                                        {/* Price */}
                                        <div className="d-flex justify-content-between align-items-center mt-3">
                                            <span className="badge bg-gradient text-white">
                                                {item.category || 'JUICE'}
                                            </span>
                                            <h5 className="mb-0 text-gradient">
                                                LKR {item.price || '250'}
                                            </h5>
                                        </div>

                                        {/* Add to Cart Button */}
                                        <button
                                            className="btn btn-primary-custom w-100 mt-3"
                                            onClick={() => handleAddToCart(item)}
                                            disabled={addingToCart === item.id}
                                        >
                                            {addingToCart === item.id ? (
                                                <>
                                                    <FaSpinner className="fa-spin" />
                                                    Adding...
                                                </>
                                            ) : (
                                                <>
                                                    <FaShoppingCart />
                                                    Add to Cart
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* EMPTY STATE */}
                {!loading && !error && filteredItems.length === 0 && (
                    <div className="text-center py-5">
                        <GiOrange style={{fontSize: '5rem', opacity: 0.3}} />
                        <h4 className="mt-3 text-muted">
                            {searchTerm ? 'No items match your search' : 'No items available'}
                        </h4>
                    </div>
                )}

                {/* INFO BOX */}
                {!loading && !error && items.length > 0 && (
                    <div className="alert alert-info mt-4">
                        <strong>ℹ️ How it works:</strong>
                        <ol className="mb-0 mt-2">
                            <li>Items are fetched from <strong>Items Microservice</strong> (Port 8082)</li>
                            <li>Click "Add to Cart" to add items to your cart</li>
                            <li>Cart is managed by <strong>Orders Microservice</strong> (Port 8083)</li>
                            <li>Go to Cart → Review items → Checkout to place order</li>
                        </ol>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Menu;