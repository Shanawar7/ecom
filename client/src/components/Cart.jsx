import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, removeFromCart } from '../features/cartSlice';

const Cart = () => {
    const dispatch = useDispatch();
    const { items, loading, error } = useSelector((state) => state.cart);

    useEffect(() => {
        dispatch(fetchCart());
    }, [dispatch]);

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleCheckout = () => {
        alert('Thank you for your purchase! This is a demo app, so no actual payment is required.');
        dispatch(setPage('display'));
    };

    const handleRemove = (id) => {
        dispatch(removeFromCart(id)).then((res) => {
            if (res.meta.requestStatus === 'fulfilled') {
                alert('Item removed from cart');
            }
        });
    };

    return (
        <div className="cart-container glass">
            <h2>Your Shopping Cart</h2>
            {items.length === 0 ? (
                <p style={{ textAlign: 'center', opacity: 0.6 }}>Your cart is empty.</p>
            ) : (
                <>
                    {items.map((item) => (
                        <div key={item.id} className="cart-item">
                            <div className="item-info">
                                <h4 style={{ margin: 0 }}>{item.name}</h4>
                                <span style={{ opacity: 0.6 }}>${item.price} × {item.quantity}</span>
                            </div>
                            <button className="icon-btn delete-btn" onClick={() => handleRemove(item.id)}>
                                Remove
                            </button>
                        </div>
                    ))}
                    <div className="cart-total">
                        <strong>Grand Total: ${total.toFixed(2)}</strong>
                    </div>
                    <button className="premium-btn" style={{ width: '100%', marginTop: '2rem' }} onClick={handleCheckout}>
                        Proceed to Checkout
                    </button>
                </>
            )}
        </div>
    );
};

export default Cart;
