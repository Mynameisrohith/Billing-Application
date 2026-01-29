import { useContext } from 'react';
import './CartItems.css';
import { AppContext } from '../../context/AppContext';

const CartItems = () => {
    const { cartItems, removeFromCart, updateQuantity } = useContext(AppContext);

    return (
        <div className="cart-wrapper p-3 h-100 overflow-y-auto">

            {/* EMPTY STATE */}
            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <i className="bi bi-cart-x"></i>
                    <p>Your cart is empty</p>
                    <small>Add items to start shopping</small>
                </div>
            ) : (
                <div className="cart-items-list">

                    {cartItems.map((item, index) => (
                        <div key={index} className="cart-item-card">

                            {/* HEADER */}
                            <div className="cart-item-header">
                                <h6 className="item-name">{item.name}</h6>
                                <span className="item-price">
                                    ₹{(item.price * item.quantity).toFixed(2)}
                                </span>
                            </div>

                            {/* FOOTER */}
                            <div className="cart-item-footer">

                                {/* QUANTITY CONTROLS */}
                                <div className="quantity-control">
                                    <button
                                        className="qty-btn minus"
                                        disabled={item.quantity === 1}
                                        onClick={() =>
                                            updateQuantity(item.itemId, item.quantity - 1)
                                        }
                                    >
                                        <i className="bi bi-dash"></i>
                                    </button>

                                    <span className="qty-value">{item.quantity}</span>

                                    <button
                                        className="qty-btn plus"
                                        onClick={() =>
                                            updateQuantity(item.itemId, item.quantity + 1)
                                        }
                                    >
                                        <i className="bi bi-plus"></i>
                                    </button>
                                </div>

                                {/* REMOVE */}
                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromCart(item.itemId)}
                                >
                                    <i className="bi bi-trash"></i>
                                </button>
                            </div>
                        </div>
                    ))}

                </div>
            )}
        </div>
    );
};

export default CartItems;
