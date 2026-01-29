import { useState } from "react";
import "./SearchBox.css";

const SearchBox = ({ onSearch }) => {
    const [searchText, setSearchText] = useState("");

    const handleInputChange = (e) => {
        const text = e.target.value;
        setSearchText(text);
        onSearch(text);
    };

    return (
        <div className="searchbox-wrapper mb-3">
            <div className="searchbox-input-group">
                <span className="searchbox-icon">
                    <i className="bi bi-search"></i>
                </span>

                <input
                    type="text"
                    className="searchbox-input"
                    value={searchText}
                    placeholder="Search items, categories, price…"
                    onChange={handleInputChange}
                />

                {searchText && (
                    <button
                        className="searchbox-clear"
                        onClick={() => {
                            setSearchText("");
                            onSearch("");
                        }}
                    >
                        <i className="bi bi-x"></i>
                    </button>
                )}
            </div>
        </div>
    );
};

export default SearchBox;
