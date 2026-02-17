import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate checking for a logged-in user
        const storedUser = localStorage.getItem('pbz_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Mock Login Logic
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === 'admin@pbz.com' && password === 'admin') {
                    const adminUser = { id: 1, name: 'Admin User', email, role: 'admin' };
                    setUser(adminUser);
                    localStorage.setItem('pbz_user', JSON.stringify(adminUser));
                    resolve(adminUser);
                } else if (password === 'password') { // Simple password for demo
                    const normalUser = {
                        id: Date.now(),
                        name: 'John Doe',
                        email,
                        role: 'user',
                        phone: '9876543210',
                        address: '123, Food Street, Tasty City'
                    };
                    setUser(normalUser);
                    localStorage.setItem('pbz_user', JSON.stringify(normalUser));
                    resolve(normalUser);
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 1000);
        });
    };

    const signup = (userData) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newUser = { ...userData, id: Date.now(), role: 'user' };
                setUser(newUser);
                localStorage.setItem('pbz_user', JSON.stringify(newUser));
                resolve(newUser);
            }, 1000);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('pbz_user');
    };

    const updateUser = (updates) => {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('pbz_user', JSON.stringify(updatedUser));
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
