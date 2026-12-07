import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {

    // ================= URL =================

    const url = "http://localhost:4000";

    // ================= TOKEN =================

    const [token, setToken] = useState("");

    // ================= FOOD =================

    const [foodList, setFoodList] = useState([]);

    // ================= CART =================

    const [cartItems, setCartItems] = useState({});

    // ================= WISHLIST =================

    const [wishlistItems, setWishlistItems] = useState([]);

    // ================= FETCH FOOD =================

    const fetchFoodList = async () => {

        try {

            const response = await axios.get(`${url}/api/food/list`);

            if (response.data.success) {
                setFoodList(response.data.data);
            }

        } catch (error) {

            console.log(error);

        }

    };

    // ================= LOAD CART =================

    const loadCartData = async (savedToken) => {

        try {

            const response = await axios.post(
                `${url}/api/cart/get`,
                {},
                {
                    headers: {
                        token: savedToken,
                    },
                }
            );

            if (response.data.success) {
                setCartItems(response.data.cartData);
            }

        } catch (error) {

            console.log(error);

        }

    };

    // ================= LOAD WISHLIST =================

    const loadWishlist = async (savedToken) => {

        try {

            const response = await axios.post(
                `${url}/api/wishlist/get`,
                {},
                {
                    headers: {
                        token: savedToken,
                    },
                }
            );

            if (response.data.success) {

                const ids = response.data.wishlist.map(
                    (item) => item.foodId._id
                );

                setWishlistItems(ids);

            }

        } catch (error) {

            console.log(error);

        }

    };

    // ================= INITIAL LOAD =================

    useEffect(() => {

        async function loadData() {

            await fetchFoodList();

            const savedToken = localStorage.getItem("token");

            if (savedToken) {

                setToken(savedToken);

                await loadCartData(savedToken);

                await loadWishlist(savedToken);

            }

        }

        loadData();

    }, []);

    // ================= ADD TO CART =================

    const addToCart = async (itemId) => {

        setCartItems((prev) => ({
            ...prev,
            [itemId]: prev[itemId]
                ? prev[itemId] + 1
                : 1,
        }));

        if (token) {

            try {

                await axios.post(
                    `${url}/api/cart/add`,
                    { itemId },
                    {
                        headers: {
                            token,
                        },
                    }
                );

            } catch (error) {

                console.log(error);

            }

        }

    };

    // ================= REMOVE FROM CART =================

    const removeFromCart = async (itemId) => {

        setCartItems((prev) => {

            const updatedCart = { ...prev };

            if (updatedCart[itemId] > 1) {
                updatedCart[itemId]--;
            } else {
                delete updatedCart[itemId];
            }

            return updatedCart;

        });

        if (token) {

            try {

                await axios.post(
                    `${url}/api/cart/remove`,
                    { itemId },
                    {
                        headers: {
                            token,
                        },
                    }
                );

            } catch (error) {

                console.log(error);

            }

        }

    };

    // ================= ADD TO WISHLIST =================

    const addToWishlist = async (foodId) => {

        if (!token) {
            alert("Please login first");
            return;
        }

        try {

            const response = await axios.post(
                `${url}/api/wishlist/add`,
                { foodId },
                {
                    headers: {
                        token,
                    },
                }
            );

            if (response.data.success) {

                setWishlistItems((prev) => [...prev, foodId]);

            } else {

                alert(response.data.message);

            }

        } catch (error) {

            console.log(error);

        }

    };

    // ================= REMOVE FROM WISHLIST =================

    const removeFromWishlist = async (foodId) => {

        try {

            await axios.post(
                `${url}/api/wishlist/remove`,
                { foodId },
                {
                    headers: {
                        token,
                    },
                }
            );

            setWishlistItems((prev) =>
                prev.filter((id) => id !== foodId)
            );

        } catch (error) {

            console.log(error);

        }

    };

    // ================= CLEAR CART =================

    const clearCart = () => {

        setCartItems({});

    };

    // ================= TOTAL =================

    const getTotalCartAmount = () => {

        let total = 0;

        foodList.forEach((item) => {

            if (cartItems[item._id]) {

                total += item.price * cartItems[item._id];

            }

        });

        return total;

    };

    // ================= CONTEXT =================

    const contextValue = {

        url,

        token,
        setToken,

        foodList,
        setFoodList,

        cartItems,
        setCartItems,

        wishlistItems,
        setWishlistItems,

        addToCart,
        removeFromCart,

        addToWishlist,
        removeFromWishlist,

        loadWishlist,

        clearCart,

        getTotalCartAmount,

        loadCartData,

    };

    return (
        <StoreContext.Provider value={contextValue}>
            {children}
        </StoreContext.Provider>
    );

};

export default StoreContextProvider;