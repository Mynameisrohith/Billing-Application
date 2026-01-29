import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { deleteItem } from "../../service/ItemService";
import './ItemList.css';
import toast from "react-hot-toast";

const ItemList = () => {
    const { itemsData, setItemsData } = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState("");

    const filteredItems = itemsData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const removeItem = async (itemId) => {
        try {
            const response = await deleteItem(itemId);
            if (response.status === 204) {
                setItemsData(itemsData.filter(item => item.itemId !== itemId));
                toast.success("Item deleted");
            } else {
                toast.error("Unable to delete item");
            }
        } catch (error) {
            toast.error("Something went wrong");
        }
    };

    return (
        <div className="item-list-wrapper">

            {/* SEARCH */}
            <div className="search-bar">
                <i className="bi bi-search"></i>
                <input
                    type="text"
                    placeholder="Search items by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* ITEMS */}
            <div className="items-grid">
                {filteredItems.map((item) => (
                    <div className="item-card" key={item.itemId}>

                        <img
                            className="item-image"
                            src={item.imgUrl}
                            alt={item.name}
                        />

                        <div className="item-info">
                            <h6>{item.name}</h6>
                            <p>{item.categoryName}</p>

                            <span className="price-badge">
                                ₹{item.price}
                            </span>
                        </div>

                        <button
                            className="delete-btn"
                            onClick={() => removeItem(item.itemId)}
                            title="Delete item"
                        >
                            <i className="bi bi-trash"></i>
                        </button>
                    </div>
                ))}

                {filteredItems.length === 0 && (
                    <div className="empty-state">
                        <i className="bi bi-inbox"></i>
                        <p>No items found</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ItemList;
