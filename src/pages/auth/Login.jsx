import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Card } from '../../components/ui';
import { Mail, Lock, ChefHat, User, ArrowRight } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // Check if redirected from admin
        if (location.state?.from?.pathname?.includes('/admin')) {
            setIsAdmin(true);
        }
    }, [location]);

    // Manual helper for demo
    const fillAdminCredentials = () => {
        setFormData({ email: 'admin@pbz.com', password: 'admin' });
        setIsAdmin(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const user = await login(formData.email, formData.password);
            toast.success(`Welcome back, ${user.name}!`);
            navigate(user.role === 'admin' ? '/admin' : '/');
        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-orange-50/50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md bg-white border-orange-100 shadow-xl overflow-hidden">
                <div className="p-8">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                            {isAdmin ? <ChefHat size={32} /> : <User size={32} />}
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            {isAdmin ? 'Admin Portal' : 'Welcome Back'}
                        </h1>
                        <p className="text-gray-500 text-sm mt-2">
                            Please sign in to your account
                        </p>
                        <button type="button" onClick={fillAdminCredentials} className="text-xs text-primary font-medium hover:underline mt-2">
                            (Fill Demo Admin Credentials)
                        </button>
                    </div>

                    <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
                        <button
                            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${!isAdmin ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            onClick={() => setIsAdmin(false)}
                        >
                            Customer
                        </button>
                        <button
                            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${isAdmin ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            onClick={() => setIsAdmin(true)}
                        >
                            Admin
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-700">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="email"
                                    required
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-700">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="password"
                                    required
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        {!isAdmin && (
                            <div className="flex justify-end">
                                <a href="#" className="text-sm font-medium text-primary hover:text-primary-700">
                                    Forgot Password?
                                </a>
                            </div>
                        )}

                        <Button
                            className="w-full py-3 text-base flex items-center justify-center gap-2 group"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Signing In...' : 'Sign In'}
                            {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                        </Button>
                    </form>

                    {!isAdmin && (
                        <div className="mt-8 text-center text-sm text-gray-600">
                            Don't have an account?{' '}
                            <Link to="/signup" className="font-bold text-primary hover:underline">
                                Create Account
                            </Link>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
}
