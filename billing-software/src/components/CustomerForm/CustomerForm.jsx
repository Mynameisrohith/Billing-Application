import './CustomerForm.css';

const CustomerForm = ({
    customerName,
    setCustomerName,
    mobileNumber,
    setMobileNumber
}) => {
    return (
        <div className="customer-form">

            <h6 className="customer-form-title">Customer Details</h6>

            <div className="customer-field">
                <label htmlFor="customerName">Customer Name</label>
                <input
                    type="text"
                    id="customerName"
                    className="form-control form-control-sm"
                    placeholder="Enter customer name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                />
            </div>

            <div className="customer-field">
                <label htmlFor="mobileNumber">Mobile Number</label>
                <input
                    type="text"
                    id="mobileNumber"
                    className="form-control form-control-sm"
                    placeholder="Enter mobile number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    required
                />
            </div>

        </div>
    );
};

export default CustomerForm;
