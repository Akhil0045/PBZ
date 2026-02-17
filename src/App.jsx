import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { AuthProvider } from './context/AuthContext';
import { UserLayout, AdminLayout } from './layouts';
import UserLanding from './pages/UserLanding';
import AdminDashboard from './pages/AdminDashboard';
import AdminMenu from './pages/AdminMenu';
import AdminOrders from './pages/AdminOrders';
import ToastProvider from './components/ToastProvider';

// Auth Pages
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ProtectedRoute from './components/auth/ProtectedRoute';

// User Pages
import UserProfile from './pages/user/UserProfile';
import UserOrders from './pages/user/UserOrders';
import OrderTracking from './pages/user/OrderTracking';
import Favorites from './pages/user/Favorites';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <DataProvider>
                    <ToastProvider>
                        <Routes>
                            {/* Auth Routes */}
                            <Route path="/login" element={<Login />} />
                            <Route path="/signup" element={<Signup />} />

                            {/* User Routes */}
                            <Route path="/" element={<UserLayout />}>
                                <Route index element={<UserLanding />} />
                                <Route path="profile" element={<UserProfile />} />
                                <Route path="orders" element={<UserOrders />} />
                                <Route path="track/:orderId" element={<OrderTracking />} />
                                <Route path="favorites" element={<Favorites />} />
                            </Route>

                            {/* Admin Routes */}
                            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                                <Route path="/admin" element={<AdminLayout />}>
                                    <Route index element={<AdminDashboard />} />
                                    <Route path="menu" element={<AdminMenu />} />
                                    <Route path="orders" element={<AdminOrders />} />
                                </Route>
                            </Route>

                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </ToastProvider>
                </DataProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
