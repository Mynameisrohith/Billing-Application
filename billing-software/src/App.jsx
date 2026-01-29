import Menubar from "./components/Menubar/Menubar";
import Dashboard from "./pages/Dashboard/Dashboard";
import ManageUsers from "./pages/ManageUsers/ManageUsers";
import ManageItems from "./pages/ManageItems/ManageItems";
import ManageCategory from "./pages/ManageCategory/ManageCategory";
import Explore from "./pages/Explore/Explore";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login/Login";
import OrderHistory from "./pages/OrderHistory/OrderHistory";
import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import NotFound from "./pages/NotFound/NotFound";

const App = () => {
    const location = useLocation();
    const { auth } = useContext(AppContext);

    /* Prevent logged-in users from seeing login page */
    const LoginRoute = ({ element }) => {
        if (auth.token) {
            return <Navigate to="/dashboard" replace />;
        }
        return element;
    };

    /* Protect routes with role-based access */
    const ProtectedRoute = ({ element, allowedRoles }) => {
        if (!auth.token) {
            return <Navigate to="/login" replace />;
        }
        if (allowedRoles && !allowedRoles.includes(auth.role)) {
            return <Navigate to="/dashboard" replace />;
        }
        return element;
    };

    return (
        <>
            {/* Global Toasts */}
            <Toaster position="top-right" />

            {/* Navbar (hidden on login page) */}
            {location.pathname !== "/login" && <Menubar />}

            {/* Main App Routes */}
            <div className="app-content">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/explore" element={<Explore />} />
                    <Route path="/orders" element={<OrderHistory />} />

                    {/* Admin-only routes */}
                    <Route
                        path="/category"
                        element={
                            <ProtectedRoute
                                element={<ManageCategory />}
                                allowedRoles={["ROLE_ADMIN"]}
                            />
                        }
                    />
                    <Route
                        path="/users"
                        element={
                            <ProtectedRoute
                                element={<ManageUsers />}
                                allowedRoles={["ROLE_ADMIN"]}
                            />
                        }
                    />
                    <Route
                        path="/items"
                        element={
                            <ProtectedRoute
                                element={<ManageItems />}
                                allowedRoles={["ROLE_ADMIN"]}
                            />
                        }
                    />

                    {/* Auth */}
                    <Route
                        path="/login"
                        element={<LoginRoute element={<Login />} />}
                    />

                    {/* Fallback */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>
        </>
    );
};

export default App;
