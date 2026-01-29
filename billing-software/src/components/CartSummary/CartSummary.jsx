import { useContext, useState } from 'react';
import './CartSummary.css';
import { AppContext } from '../../context/AppContext';
import ReceiptPopup from '../ReceiptPopup/ReceiptPopup';
import { createOrder, deleteOrder } from '../../service/OrderService';
import toast from 'react-hot-toast';
import { createRazorpayOrder, verifyPayment } from '../../service/PaymentService';
import { AppConstants } from '../../utils/Constants';

const CartSummary = ({ customerName, mobileNumber, setCustomerName, setMobileNumber }) => {
    const { cartItems, clearCart } = useContext(AppContext);

    const [isProcessing, setIsProcessing] = useState(false);
    const [orderDetails, setOrderDetails] = useState(null);
    const [showPopup, setShowPopup] = useState(false);

    const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    const tax = totalAmount * 0.01;
    const grandTotal = totalAmount + tax;

    const clearAll = () => {
        setCustomerName("");
        setMobileNumber("");
        clearCart();
    };

    const placeOrder = () => {
        setShowPopup(true);
        clearAll();
    };

    const handlerPrintReceipt = () => window.print();

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const deleteOrderOnFailure = async (orderId) => {
        try {
            await deleteOrder(orderId);
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong 👎");
        }
    };

    /* ====================== PAYMENT LOGIC (UNCHANGED) ====================== */
    const completePayment = async (paymentMode) => {
        if (!customerName || !mobileNumber) {
            toast.error("Please enter customer details");
            return;
        }
        if (cartItems.length === 0) {
            toast.error("Your cart is empty");
            return;
        }

        const orderData = {
            customerName,
            phoneNumber: mobileNumber,
            cartItems,
            subTotal: totalAmount,
            tax,
            grandTotal,
            paymentMethod: paymentMode.toUpperCase()
        };

        setIsProcessing(true);
        try {
            const response = await createOrder(orderData);
            const savedOrderData = response.data;

            if (response.status === 201 && paymentMode === "cash") {
                toast.success("Cash received");
                setOrderDetails(savedOrderData);
            } else if (response.status === 201 && paymentMode === "upi") {

                const razorpayLoaded = await loadRazorpayScript();
                if (!razorpayLoaded) {
                    toast.error("Unable to load Razorpay");
                    await deleteOrderOnFailure(savedOrderData.orderId);
                    return;
                }

                const razorpayResponse = await createRazorpayOrder({
                    amount: grandTotal,
                    currency: 'INR'
                });

                const options = {
                    key: AppConstants.RAZORPAY_KEY_ID,
                    amount: razorpayResponse.data.amount,
                    currency: razorpayResponse.data.currency,
                    order_id: razorpayResponse.data.id,
                    name: "My Retail Shop",
                    description: "Order payment",
                    handler: async (response) => {
                        await verifyPaymentHandler(response, savedOrderData);
                    },
                    prefill: {
                        name: customerName,
                        contact: mobileNumber
                    },
                    theme: { color: '#2563eb' },
                    modal: {
                        ondismiss: async () => {
                            await deleteOrderOnFailure(savedOrderData.orderId);
                            toast.error("Payment cancelled");
                        }
                    }
                };

                const rzp = new window.Razorpay(options);
                rzp.on("payment.failed", async () => {
                    await deleteOrderOnFailure(savedOrderData.orderId);
                    toast.error("Payment failed");
                });
                rzp.open();
            }
        } catch (error) {
            console.log(error);
            toast.error("Payment processing failed");
        } finally {
            setIsProcessing(false);
        }
    };

    const verifyPaymentHandler = async (response, savedOrderData) => {
        const paymentData = {
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
            orderId: savedOrderData.orderId
        };

        try {
            const paymentResponse = await verifyPayment(paymentData);
            if (paymentResponse.status === 200) {
                toast.success("Payment successful");
                setOrderDetails({
                    ...savedOrderData,
                    paymentDetails: {
                        razorpayOrderId: response.razorpay_order_id,
                        razorpayPaymentId: response.razorpay_payment_id,
                        razorpaySignature: response.razorpay_signature
                    }
                });
            } else {
                toast.error("Payment failed");
            }
        } catch (error) {
            toast.error("Payment verification failed");
        }
    };

    /* ====================== UI ====================== */
    return (
        <div className="cart-summary-card">

            {/* PRICE BREAKDOWN */}
            <div className="summary-section">
                <div className="summary-row">
                    <span>Subtotal</span>
                    <span>₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                    <span>Tax (1%)</span>
                    <span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="summary-total">
                    <span>Total</span>
                    <span>₹{grandTotal.toFixed(2)}</span>
                </div>
            </div>

            {/* PAYMENT BUTTONS */}
            <div className="payment-actions">
                <button
                    className="pay-btn cash"
                    disabled={isProcessing}
                    onClick={() => completePayment("cash")}
                >
                    {isProcessing ? "Processing..." : "Cash 💵"}
                </button>

                <button
                    className="pay-btn upi"
                    disabled={isProcessing}
                    onClick={() => completePayment("upi")}
                >
                    {isProcessing ? "Processing..." : "UPI 💳"}
                </button>
            </div>

            {/* PLACE ORDER */}
            <button
                className="place-order-btn"
                disabled={isProcessing || !orderDetails}
                onClick={placeOrder}
            >
                Place Order 🧾
            </button>

            {/* RECEIPT */}
            {showPopup && (
                <ReceiptPopup
                    orderDetails={{
                        ...orderDetails,
                        razorpayOrderId: orderDetails.paymentDetails?.razorpayOrderId,
                        razorpayPaymentId: orderDetails.paymentDetails?.razorpayPaymentId
                    }}
                    onClose={() => setShowPopup(false)}
                    onPrint={handlerPrintReceipt}
                />
            )}
        </div>
    );
};

export default CartSummary;
