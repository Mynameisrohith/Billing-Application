import { createContext, useEffect, useState } from "react";
import { fetchCategories } from "../service/CategoryService.js";
import { fetchItems } from "../service/ItemService.js";

export const AppContext = createContext(null);

export const AppContextProvider = ({ children }) => {

    const [categories, setCategories] = useState([]);
    const [itemsData, setItemsData] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const [auth, setAuth] = useState({ token: null, role: null });

    /* ---------------- AUTH ---------------- */

    const setAuthData = (token, role) => {
        setAuth({ token, role });
    };

    /* ---------------- CART ---------------- */

    const addToCart = (item) => {
        setCartItems(prevCart => {
            const existingItem = prevCart.find(
                cartItem => cartItem.itemId === item.itemId
            );

            if (existingItem) {
                return prevCart.map(cartItem =>
                    cartItem.itemId === item.itemId
                        ? { ...cartItem, quantity: cartItem.quantity + 1 }
                        : cartItem
                );
            }

            return [...prevCart, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (itemId) => {
        setCartItems(prev =>
            prev.filter(item => item.itemId !== itemId)
        );
    };

    const updateQuantity = (itemId, newQuantity) => {
        setCartItems(prev =>
            prev.map(item =>
                item.itemId === itemId
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        );
    };

    const clearCart = () => setCartItems([]);

    /* ---------------- INITIAL LOAD ---------------- */

    useEffect(() => {
        async function loadData() {
            const token = localStorage.getItem("token");
            const role = localStorage.getItem("role");

            if (token && role) {
                setAuthData(token, role);
            }

            const [categoryRes, itemRes] = await Promise.all([
                fetchCategories(),
                fetchItems()
            ]);

            setCategories(categoryRes.data);
            setItemsData(itemRes.data);
        }

        loadData();
    }, []);

    /* ---------------- CONTEXT VALUE ---------------- */

    const contextValue = {
        categories,
        setCategories,
        itemsData,
        setItemsData,
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        auth,
        setAuthData
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};
