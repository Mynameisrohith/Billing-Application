import { useContext } from 'react';
import './Item.css';
import { AppContext } from '../../context/AppContext';

const Item = ({ itemName, itemPrice, itemImage, itemId }) => {
    const { addToCart } = useContext(AppContext);

    const handleAddToCart = () => {
        addToCart({
            name: itemName,
            price: itemPrice,
            quantity: 1,
            itemId: itemId
        });
    };

    return (
        <div className="item-card">

            <div className="item-image-wrapper">
                <img src={itemImage} alt={itemName} />
            </div>

            <div className="item-info">
                <h6 className="item-name">{itemName}</h6>
                <span className="item-price">₹{itemPrice}</span>
            </div>

            <button className="add-btn" onClick={handleAddToCart}>
                <i className="bi bi-plus-lg"></i>
            </button>

        </div>
    );
};

export default Item;
