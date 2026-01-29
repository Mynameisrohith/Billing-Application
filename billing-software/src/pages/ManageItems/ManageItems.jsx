import "./ManageItems.css";
import ItemForm from "../../components/ItemForm/ItemForm";
import ItemList from "../../components/ItemsList/ItemList";

const ManageItems = () => {
    return (
        <div className="manage-items-page">
            <div className="manage-items-header">
                <h2>Manage Items</h2>
                <p>Add, view and maintain store items</p>
            </div>

            <div className="manage-items-layout">
                <div className="manage-items-form">
                    <ItemForm />
                </div>

                <div className="manage-items-list">
                    <ItemList />
                </div>
            </div>
        </div>
    );
};

export default ManageItems;
