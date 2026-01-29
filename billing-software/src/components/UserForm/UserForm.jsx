import { useState } from "react";
import { addUser } from "../../service/UserService";
import toast from "react-hot-toast";
import "./UserForm.css";

const UserForm = ({ setUsers }) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        role: "ROLE_USER",
    });

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await addUser(data);
            setUsers((prevUsers) => [...prevUsers, response.data]);
            toast.success("User created successfully");
            setData({
                name: "",
                email: "",
                password: "",
                role: "ROLE_USER",
            });
        } catch (error) {
            console.error(error);
            toast.error("Error while creating the user");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="user-form-wrapper">
            <div className="user-form-card">
                <div className="user-form-header">
                    <i className="bi bi-person-plus-fill"></i>
                    <h5>Add New User</h5>
                </div>

                <form onSubmit={onSubmitHandler}>

                    <div className="form-floating mb-3">
                        <input
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                            placeholder="Name"
                            value={data.name}
                            onChange={onChangeHandler}
                            required
                        />
                        <label htmlFor="name">Full Name</label>
                    </div>

                    <div className="form-floating mb-3">
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            placeholder="Email"
                            value={data.email}
                            onChange={onChangeHandler}
                            required
                        />
                        <label htmlFor="email">Email Address</label>
                    </div>

                    <div className="form-floating mb-4">
                        <input
                            type="password"
                            className="form-control"
                            id="password"
                            name="password"
                            placeholder="Password"
                            value={data.password}
                            onChange={onChangeHandler}
                            required
                        />
                        <label htmlFor="password">Password</label>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-warning w-100 user-submit-btn"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                Saving...
                            </>
                        ) : (
                            "Create User"
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UserForm;
