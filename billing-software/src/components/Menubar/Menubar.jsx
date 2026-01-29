import './MenuBar.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../../context/AppContext.jsx';

const Menubar = () => {
    const { setAuthData, auth } = useContext(AppContext);
    const navigate = useNavigate();
    const location = useLocation();

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setAuthData(null, null);
        navigate("/login");
    };

    const isActive = (path) => location.pathname === path;
    const isAdmin = auth.role === "ROLE_ADMIN";

    return (
        <nav className="navbar navbar-expand-lg navbar-dark px-3 shadow-sm">

            {/* ===== LEFT BRAND ===== */}
            <Link className="navbar-brand d-flex align-items-center gap-2" to="/dashboard">
                <span
                    style={{
                        fontSize: '20px',
                        fontWeight: '700',
                        letterSpacing: '0.5px',
                        color: '#e5e7eb'
                    }}
                >
                    BILLING
                </span>
                <span
                    style={{
                        fontSize: '20px',
                        fontWeight: '700',
                        color: '#facc15'
                    }}
                >
                    APP
                </span>
            </Link>

            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                    <li className="nav-item">
                        <Link className={`nav-link ${isActive("/dashboard") ? "fw-bold text-warning" : ""}`} to="/dashboard">
                            Dashboard
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link className={`nav-link ${isActive("/explore") ? "fw-bold text-warning" : ""}`} to="/explore">
                            Explore
                        </Link>
                    </li>

                    {isAdmin && (
                        <>
                            <li className="nav-item">
                                <Link className={`nav-link ${isActive("/items") ? "fw-bold text-warning" : ""}`} to="/items">
                                    Manage Items
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className={`nav-link ${isActive("/category") ? "fw-bold text-warning" : ""}`} to="/category">
                                    Manage Categories
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className={`nav-link ${isActive("/users") ? "fw-bold text-warning" : ""}`} to="/users">
                                    Manage Users
                                </Link>
                            </li>
                        </>
                    )}

                    <li className="nav-item">
                        <Link className={`nav-link ${isActive("/orders") ? "fw-bold text-warning" : ""}`} to="/orders">
                            Order History
                        </Link>
                    </li>
                </ul>

                {/* ===== RIGHT PROFILE (TEXT BASED) ===== */}
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item dropdown">
                        <a
                            href="#!"
                            className="nav-link dropdown-toggle d-flex align-items-center gap-2"
                            id="navbarDropdown"
                            role="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <i
                                className="bi bi-person-circle"
                                style={{ fontSize: '26px', color: '#facc15' }}
                            ></i>

                            <div className="d-none d-md-flex flex-column text-start">
                                <span style={{ fontSize: '14px', fontWeight: 600 }}>
                                    {auth.name}
                                </span>
                                <span style={{ fontSize: '12px', opacity: 0.7 }}>
                                    {isAdmin ? "Admin" : "User"}
                                </span>
                            </div>
                        </a>

                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                            <li>
                                <a href="#!" className="dropdown-item">Settings</a>
                            </li>
                            <li>
                                <a href="#!" className="dropdown-item">Activity Log</a>
                            </li>
                            <li>
                                <hr className="dropdown-divider" />
                            </li>
                            <li>
                                <button className="dropdown-item text-danger" onClick={logout}>
                                    Logout
                                </button>
                            </li>
                        </ul>
                    </li>
                </ul>

            </div>
        </nav>
    );
};

export default Menubar;
