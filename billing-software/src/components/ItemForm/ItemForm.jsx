import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";
import { addItem } from "../../service/ItemService";
import toast from "react-hot-toast";
import "./ItemForm.css";

const ItemForm = () => {

    const [image, setImage] = useState(false);
    const [loading, setLoading] = useState(false);

    const { categories, setCategories, setItemsData, itemsData } =
        useContext(AppContext);

    const [data, setData] = useState({
        name: "",
        categoryId: "",
        price: "",
        description: "",
    });

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        if (!image) {
            toast.error("Select Image");
            return;
        }

        setLoading(true);

        const formData = new FormData();
        formData.append("item", JSON.stringify(data));
        formData.append("file", image);

        try {
            const response = await addItem(formData);

            if (response.status === 201) {
                setItemsData([...itemsData, response.data]);

                setCategories(prev =>
                    prev.map(category =>
                        category.categoryId === data.categoryId
                            ? { ...category, items: category.items + 1 }
                            : category
                    )
                );

                toast.success("🎉 Item added successfully");

                setData({
                    name: "",
                    categoryId: "",
                    price: "",
                    description: "",
                });
                setImage(false);
            } else {
                toast.error("Unable to add item");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="item-form-wrapper">
            <div className="item-form-card">

                <h5 className="form-title">Add New Item</h5>

                <form onSubmit={onSubmitHandler}>

                    {/* IMAGE UPLOAD */}
                    <div className="image-upload-box">
                        <label htmlFor="image">
                            <img
                                src={image ? URL.createObjectURL(image) : assets.upload}
                                alt="Upload"
                            />
                            <span>Upload Image</span>
                        </label>
                        <input
                            type="file"
                            id="image"
                            hidden
                            onChange={(e) => setImage(e.target.files[0])}
                        />
                    </div>

                    {/* ITEM NAME */}
                    <div className="mb-3">
                        <label className="form-label">Item Name</label>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            placeholder="Eg: Veg Burger"
                            value={data.name}
                            onChange={onChangeHandler}
                            required
                        />
                    </div>

                    {/* CATEGORY */}
                    <div className="mb-3">
                        <label className="form-label">Category</label>
                        <select
                            name="categoryId"
                            className="form-control"
                            value={data.categoryId}
                            onChange={onChangeHandler}
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map((category) => (
                                <option
                                    key={category.categoryId}
                                    value={category.categoryId}
                                >
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* PRICE */}
                    <div className="mb-3">
                        <label className="form-label">Price</label>
                        <input
                            type="number"
                            name="price"
                            className="form-control"
                            placeholder="₹100.00"
                            value={data.price}
                            onChange={onChangeHandler}
                            required
                        />
                    </div>

                    {/* DESCRIPTION */}
                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                            rows="4"
                            name="description"
                            className="form-control"
                            placeholder="Short item description"
                            value={data.description}
                            onChange={onChangeHandler}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-warning w-100 mt-3"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : "Create Item"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default ItemForm;
