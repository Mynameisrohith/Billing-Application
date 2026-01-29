import { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { addCategory } from "../../service/CategoryService";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import "./CategoryForm.css";

const CategoryForm = () => {
    const { setCategories } = useContext(AppContext);
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(false);

    const [data, setData] = useState({
        name: "",
        description: "",
        bgColor: "#2c2c2c"
    });

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        if (!image) {
            toast.error("Select the image for category");
            return;
        }

        setLoading(true);

        const formData = new FormData();
        formData.append("category", JSON.stringify(data));
        formData.append("file", image);

        try {
            const response = await addCategory(formData);
            if (response.status === 201) {
                setCategories(prev => [...prev, response.data]);
                toast.success("Category added successfully");

                setData({
                    name: "",
                    description: "",
                    bgColor: "#2c2c2c"
                });
                setImage(false);
            }
        } catch (error) {
            console.error(error);
            toast.error("Error adding category");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="category-form-wrapper">
            <div className="category-form-card">

                <h5 className="form-title">Add New Category</h5>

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

                    {/* NAME */}
                    <div className="mb-3">
                        <label className="form-label">Category Name</label>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            placeholder="Eg: Beverages"
                            value={data.name}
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
                            placeholder="Short category description"
                            value={data.description}
                            onChange={onChangeHandler}
                        />
                    </div>

                    {/* COLOR PICKER */}
                    <div className="color-picker-row">
                        <label className="form-label mb-0">Background Color</label>
                        <input
                            type="color"
                            name="bgColor"
                            value={data.bgColor}
                            onChange={onChangeHandler}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-warning w-100 mt-3"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : "Create Category"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default CategoryForm;
