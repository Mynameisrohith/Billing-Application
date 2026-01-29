import { useState } from "react";
import { deleteUser } from "../../service/UserService";
import toast from "react-hot-toast";
import "./UserList.css";

const UsersList = ({ users, setUsers }) => {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const deleteByUserId = async (id) => {
        try {
            await deleteUser(id);
            setUsers(prevUsers => prevUsers.filter(user => user.userId !== id));
            toast.success("User deleted successfully");
        } catch (error) {
            console.error(error);
            toast.error("Unable to delete user");
        }
    };

    return (
        <div className="users-list-wrapper">

            {/* Search */}
            <div className="users-search mb-3">
                <i className="bi bi-search"></i>
                <input
                    type="text"
                    placeholder="Search users by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* List */}
            <div className="users-list">
                {filteredUsers.length === 0 ? (
                    <p className="text-muted text-center mt-4">
                        No users found
                    </p>
                ) : (
                    filteredUsers.map(user => (
                        <div key={user.userId} className="user-card">
                            <div className="user-avatar">
                                <i className="bi bi-person-circle"></i>
                            </div>

                            <div className="user-info">
                                <h6>{user.name}</h6>
                                <span>{user.email}</span>
                            </div>

                            <button
                                className="delete-btn"
                                onClick={() => deleteByUserId(user.userId)}
                                title="Delete user"
                            >
                                <i className="bi bi-trash"></i>
                            </button>
                        </div>
                    ))
                )}
            </div>

        </div>
    );
};

export default UsersList;
