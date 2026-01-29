import './ReceiptPopup.css';
import './Print.css';

const ReceiptPopup = ({ orderDetails, onClose, onPrint }) => {
    return (
        <div className="receipt-overlay">
            <div className="receipt-card">

                {/* HEADER */}
                <div className="receipt-header">
                    <i className="bi bi-check-circle-fill success-icon"></i>
                    <h3>Payment Successful</h3>
                    <span className="receipt-subtitle">Order Receipt</span>
                </div>

                {/* META */}
                <div className="receipt-meta">
                    <div><strong>Order ID:</strong> {orderDetails.orderId}</div>
                    <div><strong>Customer:</strong> {orderDetails.customerName}</div>
                    <div><strong>Phone:</strong> {orderDetails.phoneNumber}</div>
                </div>

                <hr />

                {/* ITEMS */}
                <h5 className="section-title">Items</h5>
                <div className="items-scroll">
                    {orderDetails.items.map((item, index) => (
                        <div className="item-row" key={index}>
                            <span>{item.name} × {item.quantity}</span>
                            <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                </div>

                <hr />

                {/* TOTALS */}
                <div className="totals">
                    <div>
                        <span>Subtotal</span>
                        <span>₹{orderDetails.subtotal.toFixed(2)}</span>
                    </div>
                    <div>
                        <span>Tax (1%)</span>
                        <span>₹{orderDetails.tax.toFixed(2)}</span>
                    </div>
                    <div className="grand-total">
                        <span>Total</span>
                        <span>₹{orderDetails.grandTotal.toFixed(2)}</span>
                    </div>
                </div>

                {/* PAYMENT */}
                <div className="payment-info">
                    <strong>Payment Method:</strong>{" "}
                    {orderDetails.paymentMethod === "CASH" ? "Cash 💸" : "UPI 💳"}
                </div>

                {orderDetails.paymentMethod === "UPI" && (
                    <div className="upi-details">
                        <div><strong>Razorpay Order ID:</strong> {orderDetails.razorpayOrderId}</div>
                        <div><strong>Razorpay Payment ID:</strong> {orderDetails.razorpayPaymentId}</div>
                    </div>
                )}

                {/* ACTIONS */}
                <div className="receipt-actions">
                    <button className="btn btn-warning" onClick={onPrint}>
                        Print
                    </button>
                    <button className="btn btn-danger" onClick={onClose}>
                        Close
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ReceiptPopup;
