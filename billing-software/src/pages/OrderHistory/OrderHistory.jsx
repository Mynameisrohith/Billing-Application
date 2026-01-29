import { useEffect, useState } from "react";
import "./OrderHistory.css";
import { latestOrders } from "../../service/OrderService";
import toast from "react-hot-toast";

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                const response = await latestOrders();
                setOrders(response.data);
            } catch (error) {
                console.error(error);
                toast.error("Error fetching orders");
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const formatItems = (items) =>
        items.map(item => `${item.name} × ${item.quantity}`).join(", ");

    const formatDate = (dateString) =>
        new Date(dateString).toLocaleString("en-IN", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });

    if (loading) {
        return <div className="orders-loading">Loading orders…</div>;
    }

    if (orders.length === 0) {
        return <div className="orders-empty">No orders found</div>;
    }

    return (
        <div className="order-history-page">

            {/* HEADER */}
            <div className="order-history-header">
                <div>
                    <h2>Order History</h2>
                    <p>Track customer orders & payment status</p>
                </div>
                <span className="orders-count">
                    {orders.length} Orders
                </span>
            </div>

            {/* TABLE */}
            <div className="order-table-wrapper">
                <table className="order-table">
                    <thead>
                        <tr>
                            <th>Order</th>
                            <th>Customer</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Payment</th>
                            <th>Status</th>
                            <th>Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map(order => (
                            <tr key={order.orderId}>
                                <td className="order-id">
                                    #{order.orderId.substring(0, 8)}
                                </td>

                                <td>
                                    <strong>{order.customerName}</strong>
                                    <div className="text-muted small">
                                        {order.phoneNumber}
                                    </div>
                                </td>

                                <td className="items-column">
                                    {formatItems(order.items)}
                                </td>

                                <td className="amount">
                                    ₹{Number(order.grandTotal).toFixed(2)}
                                </td>

                                <td>
                                    <span className={`payment-pill ${order.paymentMethod.toLowerCase()}`}>
                                        {order.paymentMethod}
                                    </span>
                                </td>

                                <td>
                                    <span
                                        className={`status-pill ${
                                            order.paymentDetails?.status === "COMPLETED"
                                                ? "completed"
                                                : "pending"
                                        }`}
                                    >
                                        {order.paymentDetails?.status || "PENDING"}
                                    </span>
                                </td>

                                <td className="date">
                                    {formatDate(order.createdAt)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default OrderHistory;
