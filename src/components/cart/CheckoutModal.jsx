import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X, Clock } from 'lucide-react';
import { Button, Card } from '../ui';
import { useData } from '../../context/DataContext';

export function CheckoutModal({ isOpen, onClose }) {
    const { cart, cartTotal, addOrder } = useData();
    const [step, setStep] = useState('form'); // form | success
    const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
    const [orderId, setOrderId] = useState(null);
    const [progress, setProgress] = useState(0);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newOrder = addOrder({
            customerName: formData.name,
            items: cart,
            total: cartTotal,
            address: formData.address,
            phone: formData.phone,
        });
        setOrderId(newOrder.id);
        setStep('success');
    };

    const handleClose = () => {
        setStep('form');
        setFormData({ name: '', phone: '', address: '' });
        setProgress(0);
        onClose();
    };

    // Simulate progress bar logic
    useEffect(() => {
        if (step === 'success') {
            const timer = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(timer);
                        return 100;
                    }
                    return prev + 1;
                });
            }, 100);
            return () => clearInterval(timer);
        }
    }, [step]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />

            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
            >
                {step === 'form' ? (
                    <div className="p-8">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
                            <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="space-y-4">
                                <input
                                    required
                                    className="w-full p-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500/20 outline-none transition-all font-medium placeholder:text-gray-400"
                                    placeholder="Full Name"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                                <input
                                    required
                                    type="tel"
                                    className="w-full p-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500/20 outline-none transition-all font-medium placeholder:text-gray-400"
                                    placeholder="Phone Number"
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                />
                                <textarea
                                    required
                                    rows="3"
                                    className="w-full p-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500/20 outline-none transition-all resize-none font-medium placeholder:text-gray-400"
                                    placeholder="Delivery Address"
                                    value={formData.address}
                                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                                />
                            </div>

                            <div className="bg-orange-50 p-6 rounded-2xl flex justify-between items-center mt-8 border border-orange-100">
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Total Amount</span>
                                    <span className="text-xs text-orange-400 font-medium">Cash on Delivery</span>
                                </div>
                                <span className="text-3xl font-bold text-gray-900">₹{cartTotal}</span>
                            </div>

                            <Button type="submit" className="w-full text-lg py-4 shadow-xl shadow-orange-500/20">
                                Place Order
                            </Button>
                        </form>
                    </div>
                ) : (
                    <div className="p-10 text-center flex flex-col items-center">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            type="spring"
                            className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-green-200 shadow-xl"
                        >
                            <CheckCircle className="w-12 h-12" />
                        </motion.div>

                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
                        <p className="text-gray-500 mb-8 max-w-[260px] mx-auto leading-relaxed">
                            Sit back and relax. Your order <span className="font-mono font-bold text-gray-900 bg-gray-100 px-2 py-0.5 rounded">#{orderId}</span> is being prepared.
                        </p>

                        {/* Estimated Time Progress Bar */}
                        <div className="w-full bg-gray-100 rounded-full h-14 relative overflow-hidden mb-8 flex items-center px-4">
                            <div
                                className="absolute top-0 left-0 bottom-0 bg-orange-100 transition-all duration-300 ease-out"
                                style={{ width: `${progress}%` }}
                            />
                            <div className="relative z-10 flex items-center justify-between w-full">
                                <div className="flex items-center gap-2 text-orange-800 font-medium">
                                    <Clock className="w-4 h-4" />
                                    <span className="text-sm">Estimated Time</span>
                                </div>
                                <span className="text-orange-900 font-bold">15 mins</span>
                            </div>
                        </div>

                        <Button onClick={handleClose} variant="secondary" className="w-full py-3 text-gray-600 hover:text-gray-900">
                            Continue Ordering
                        </Button>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
