import "./ManageUser.css";
import UserForm from "../../components/UserForm/UserForm";
import UsersList from "../../components/UsersList/UserList";
import { useEffect, useState } from "react";
import { fetchUsers } from "../../service/UserService";
import toast from "react-hot-toast";

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function loadUsers() {
            try {
                setLoading(true);
                const response = await fetchUsers();
                setUsers(response.data);
            } catch (error) {
                console.error(error);
                toast.error("Unable to fetch users");
            } finally {
                setLoading(false);
            }
        }
        loadUsers();
    }, []);

    return (
        <div className="manage-users-page">
            <div className="manage-users-header">
                <h2>Manage Users</h2>
                <p>Create and manage system users</p>
            </div>

            <div className="manage-users-layout">
                <div className="manage-users-form">
                    <UserForm setUsers={setUsers} />
                </div>

                <div className="manage-users-list">
                    {loading ? (
                        <div className="loading-state">Loading users...</div>
                    ) : (
                        <UsersList users={users} setUsers={setUsers} />
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageUsers;
