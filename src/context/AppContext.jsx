import { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser")) || null
  );
  const [cart, setCart] = useState(user?.cart || []);

  useEffect(() => {
    if (user) {
      const allUsers = JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = allUsers.map((u) =>
        u.email === user.email ? { ...u, cart: cart } : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ ...user, cart: cart })
      );
    }
  }, [cart, user]);

  const login = (userData) => {
    setUser(userData);
    setCart(userData.cart || []);
    localStorage.setItem("loggedInUser", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    localStorage.removeItem("loggedInUser");
  };

  const addToCart = (product, qty) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists)
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + qty } : i
        );
      return [...prev, { ...product, qty }];
    });
  };

  const checkout = () => {
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];

    const newOrder = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleString(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    };

    const updatedUsers = allUsers.map((u) => {
      if (u.email === user.email) {
        return {
          ...u,
          orders: [...(u.orders || []), newOrder],
          cart: [],
        };
      }
      return u;
    });

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    setCart([]);
    const updatedSessionUser = updatedUsers.find((u) => u.email === user.email);
    setUser(updatedSessionUser);
    localStorage.setItem("loggedInUser", JSON.stringify(updatedSessionUser));
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateUserDetails = (updatedData) => {
    setUser(updatedData);
    localStorage.setItem("loggedInUser", JSON.stringify(updatedData));

    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = allUsers.map((u) =>
      u.email === updatedData.email ? updatedData : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        cart,
        login,
        logout,
        addToCart,
        checkout,
        updateQty,
        removeFromCart,
        updateUserDetails,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
