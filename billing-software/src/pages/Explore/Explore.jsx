import { useContext, useState } from 'react';
import './Explore.css';
import { AppContext } from '../../context/AppContext';
import DisplayItems from '../../components/DisplayItems/DisplayItems';
import CustomerForm from '../../components/CustomerForm/CustomerForm';
import CartSummary from '../../components/CartSummary/CartSummary';
import CartItems from '../../components/CartItems/CartItems';
import DisplayCategory from '../../components/DisplayCategory/DisplayCategory';

const Explore = () => {
    const { categories } = useContext(AppContext);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [mobileNumber, setMobileNumber] = useState("");

    return (
        <div className="explore-container">

            {/* LEFT PANEL */}
            <div className="explore-left">
                <div className="panel-card category-panel">
                    <DisplayCategory
                        
                        categories={categories}
                    />
                </div>

                <div className="panel-card items-panel">
                    <DisplayItems selectedCategory={selectedCategory} />
                </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="explore-right">

                <div className="panel-card customer-panel">
                    <CustomerForm
                        customerName={customerName}
                        setCustomerName={setCustomerName}
                        mobileNumber={mobileNumber}
                        setMobileNumber={setMobileNumber}
                    />
                </div>

                <div className="panel-card cart-items-panel">
                    <CartItems />
                </div>

                <div className="panel-card cart-summary-panel">
                    <CartSummary
                        customerName={customerName}
                        mobileNumber={mobileNumber}
                        setCustomerName={setCustomerName}
                        setMobileNumber={setMobileNumber}
                    />
                </div>

            </div>
        </div>
    );
};

export default Explore;
