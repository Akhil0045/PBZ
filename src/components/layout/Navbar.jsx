import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Shield, User, LogOut, FileText, Settings, Heart } from 'lucide-react';
import { Button } from '../ui';
import { cn } from '../ui';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

export function Navbar({ className }) {
    const { toggleCart, cart } = useData();
    const { user, logout } = useAuth();
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className={cn('sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100', className)}>
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <span className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white text-lg">P</span>
                    PBZ
                </Link>

                <div className="flex items-center gap-2">
                    {user ? (
                        <div className="relative">
                            <Button variant="ghost" className="flex items-center gap-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-primary font-bold">
                                    {user.name.charAt(0)}
                                </div>
                                <span className="hidden md:block font-medium text-sm">{user.name}</span>
                            </Button>

                            {isMenuOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setIsMenuOpen(false)}></div>
                                    <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden py-1 z-20">
                                        <div className="px-4 py-2 border-b border-gray-50">
                                            <p className="text-xs font-bold text-gray-400 uppercase">Account</p>
                                            <p className="text-sm font-semibold truncate">{user.email}</p>
                                        </div>
                                        {user.role === 'admin' && (
                                            <Link to="/admin" onClick={() => setIsMenuOpen(false)}>
                                                <div className="px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700">
                                                    <Shield size={16} /> Admin Dashboard
                                                </div>
                                            </Link>
                                        )}
                                        <Link to="/orders" onClick={() => setIsMenuOpen(false)}>
                                            <div className="px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700">
                                                <FileText size={16} /> My Orders
                                            </div>
                                        </Link>
                                        <Link to="/favorites" onClick={() => setIsMenuOpen(false)}>
                                            <div className="px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700">
                                                <Heart size={16} /> Favorites
                                            </div>
                                        </Link>
                                        <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                                            <div className="px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700">
                                                <Settings size={16} /> Settings
                                            </div>
                                        </Link>
                                        <div className="border-t border-gray-50 mt-1">
                                            <button onClick={handleLogout} className="w-full text-left px-4 py-2 hover:bg-red-50 flex items-center gap-2 text-sm text-red-600">
                                                <LogOut size={16} /> Sign Out
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link to="/admin">
                                <Button variant="ghost" size="sm" className="hidden md:flex">
                                    <Shield className="w-4 h-4 mr-2" /> Admin
                                </Button>
                            </Link>
                            <Link to="/login">
                                <Button variant="ghost" size="sm">
                                    <User className="w-4 h-4 mr-2" /> Sign In
                                </Button>
                            </Link>
                        </div>
                    )}

                    <Button variant="ghost" size="icon" className="relative group" onClick={toggleCart}>
                        <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        {cartCount > 0 && (
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        )}
                    </Button>
                </div>
            </div>
        </nav>
    );
}
