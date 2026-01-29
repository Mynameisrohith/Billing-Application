import CategoryForm from "../../components/CategoryForm/CategoryForm";
import CategoryList from "../../components/CategoryList/CategoryList";
import "./ManageCategory.css";

const ManageCategory = () => {
    return (
        <div className="manage-category-page">
            <div className="manage-category-header">
                <h2>Manage Categories</h2>
                <p>Create, view and organize product categories</p>
            </div>

            <div className="manage-category-layout">
                <div className="manage-category-form">
                    <CategoryForm />
                </div>

                <div className="manage-category-list">
                    <CategoryList />
                </div>
            </div>
        </div>
    );
};

export default ManageCategory;
