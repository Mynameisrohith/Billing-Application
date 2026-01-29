import { useEffect, useState } from 'react';
import './Dashboard.css';
import { fetchDashboardData } from '../../service/Dashboard';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                const response = await fetchDashboardData();
                setData(response.data);
            } catch (error) {
                console.error(error);
                toast.error("Something went wrong!");
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) return <div className="dashboard-loading">Loading dashboard...</div>;
    if (!data) return <div className="dashboard-error">Unable to load dashboard</div>;

    const todaySales = Number(data.todaySales || 0).toFixed(2);
    const recentOrders = data.recentOrders || [];

    return (
        <div className="dashboard-wrapper">
            <div className="dashboard-header">
                <h2>Dashboard Overview</h2>
                <span className="dashboard-subtitle">
                    Real-time sales & order insights
                </span>
            </div>

            {/* ===== STATS ===== */}
            <div className="stats-grid">

                <div className="stats-card sales">
                    <div className="stats-icon">
                        <i className="bi bi-currency-rupee"></i>
                    </div>
                    <div className="stats-content">
                        <span>Today's Sales</span>
                        <h3>₹{todaySales}</h3>
                    </div>
                </div>

                <div className="stats-card orders">
                    <div className="stats-icon">
                        <i className="bi bi-cart-check"></i>
                    </div>
                    <div className="stats-content">
                        <span>Today's Orders</span>
                        <h3>{data.todayOrderCount ?? 0}</h3>
                    </div>
                </div>

            </div>

            {/* ===== RECENT ORDERS ===== */}
            <div className="recent-order-card">
                <div className="recent-header">
                    <h3>
                        <i className="bi bi-clock-history"></i>
                        Recent Orders
                    </h3>
                </div>

                {recentOrders.length === 0 ? (
                    <div className="empty-orders">
                        <i className="bi bi-inbox"></i>
                        <p>No recent orders yet</p>
                    </div>
                ) : (
                    <div className="orders-table-container">
                        <table className="orders-table">
                            <thead>
                                <tr>
                                    <th>Order</th>
                                    <th>Customer</th>
                                    <th>Amount</th>
                                    <th>Payment</th>
                                    <th>Status</th>
                                    <th>Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map(order => (
                                    <tr key={order.orderId}>
                                        <td>{order.orderId.substring(0, 8)}</td>
                                        <td>{order.customerName}</td>
                                        <td className="amount">
                                            ₹{Number(order.grandTotal || 0).toFixed(2)}
                                        </td>
                                        <td>
                                            <span className={`payment-chip ${order.paymentMethod.toLowerCase()}`}>
                                                {order.paymentMethod}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`status-chip ${order.paymentDetails.status.toLowerCase()}`}>
                                                {order.paymentDetails.status}
                                            </span>
                                        </td>
                                        <td className="time">
                                            {new Date(order.createdAt).toLocaleTimeString([], {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
