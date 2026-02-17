import { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_MENU, INITIAL_ORDERS } from '../data/mockData';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [menu, setMenu] = useState(INITIAL_MENU);
    const [orders, setOrders] = useState(INITIAL_ORDERS);
    const [toast, setToast] = useState(null);

    // Initialize Cart from LocalStorage
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem('pbz_cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (e) {
            return [];
        }
    });

    const [isCartOpen, setIsCartOpen] = useState(false);

    // Persist Cart to LocalStorage
    useEffect(() => {
        localStorage.setItem('pbz_cart', JSON.stringify(cart));
    }, [cart]);

    // Favorites Logic
    const [favorites, setFavorites] = useState(() => {
        try {
            const saved = localStorage.getItem('pbz_favorites');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('pbz_favorites', JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (itemId) => {
        setFavorites(prev => {
            if (prev.includes(itemId)) {
                return prev.filter(id => id !== itemId);
            } else {
                return [...prev, itemId];
            }
        });
    };

    // Stats
    const stats = {
        totalOrders: orders.length,
        pendingOrders: orders.filter(o => ['pending', 'preparing', 'out for delivery'].includes(o.status.toLowerCase())).length,
        activeRevenue: orders.filter(o => o.status === 'Completed' || o.status === 'Delivered').reduce((acc, curr) => acc + curr.total, 0),
        totalRevenue: orders.reduce((acc, curr) => acc + curr.total, 0),
    };

    // Menu Actions
    const addMenuItem = (item) => {
        setMenu([...menu, { ...item, id: Date.now() }]);
    };

    const deleteMenuItem = (id) => {
        setMenu(menu.filter(item => item.id !== id));
    };

    const updateMenuItem = (id, updatedItem) => {
        setMenu(menu.map(item => item.id === id ? { ...item, ...updatedItem } : item));
    };

    const toggleStock = (id) => {
        setMenu(menu.map(item =>
            item.id === id ? { ...item, inStock: !item.inStock } : item
        ));
    };

    // Order Actions
    const addOrder = (orderData) => {
        const newOrder = {
            id: `ORD-${Date.now().toString().slice(-4)}`,
            status: 'Pending',
            timestamp: new Date().toISOString(),
            ...orderData
        };
        setOrders([newOrder, ...orders]);
        setCart([]); // Clear cart (localStorage updates automatically via effect)
        return newOrder;
    };

    const updateOrderStatus = (orderId, newStatus) => {
        setOrders(orders.map(order =>
            order.id === orderId ? { ...order, status: newStatus } : order
        ));
    };

    // Toast Actions
    const showToast = (message) => {
        setToast(message);
        setTimeout(() => setToast(null), 3000);
    };
    const hideToast = () => setToast(null);

    // Cart Actions
    const addToCart = (item, openCart = false) => {
        if (!item.inStock) return;

        setCart(prevCart => {
            const existing = prevCart.find(i => i.id === item.id);
            if (existing) {
                return prevCart.map(i =>
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...prevCart, { ...item, quantity: 1 }];
        });

        if (openCart) {
            setIsCartOpen(true);
        } else {
            showToast(`${item.name} added`);
        }
    };

    const removeFromCart = (itemId) => {
        setCart(prevCart => prevCart.filter(i => i.id !== itemId));
    };

    const updateQuantity = (itemId, change) => {
        setCart(prevCart => prevCart.map(item => {
            if (item.id === itemId) {
                const newQuantity = Math.max(0, item.quantity + change);
                return { ...item, quantity: newQuantity };
            }
            return item;
        }).filter(item => item.quantity > 0));
    };

    const clearCart = () => setCart([]);
    const toggleCart = () => setIsCartOpen(!isCartOpen);

    const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = Math.round(cartTotal * 0.05); // 5% Tax example
    const finalTotal = cartTotal + tax;

    return (
        <DataContext.Provider value={{
            menu, orders, stats, cart, isCartOpen, cartTotal, tax, finalTotal, toast,
            addMenuItem, deleteMenuItem, updateMenuItem, toggleStock,
            addOrder, updateOrderStatus,
            addToCart, removeFromCart, updateQuantity, clearCart, toggleCart,
            showToast, hideToast,
            favorites, toggleFavorite
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
