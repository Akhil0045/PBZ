import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui';
import { useData } from '../../context/DataContext';

export function CartDrawer({ onCheckout }) {
    const { cart, isCartOpen, toggleCart, updateQuantity, cartTotal } = useData();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black z-40"
                        onClick={toggleCart}
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-xl flex flex-col"
                    >
                        <div className="flex items-center justify-between p-4 border-b">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5" /> Your Cart
                            </h2>
                            <Button variant="ghost" size="icon" onClick={toggleCart}>
                                <X className="w-6 h-6" />
                            </Button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {cart.length === 0 ? (
                                <div className="text-center text-gray-500 py-20">
                                    <p>Your cart is empty.</p>
                                    <Button variant="ghost" onClick={toggleCart} className="mt-4">Start Ordering</Button>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className="flex gap-4 p-3 bg-gray-50 rounded-xl">
                                        <div className="w-20 h-20 bg-white rounded-lg overflow-hidden shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div className="flex justify-between">
                                                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                                                <p className="font-bold">₹{item.price * item.quantity}</p>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <p className="text-xs text-gray-500">₹{item.price} each</p>
                                                <div className="flex items-center gap-3 bg-white rounded-lg px-2 py-1 shadow-sm">
                                                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-orange-500">
                                                        <Minus className="w-4 h-4" />
                                                    </button>
                                                    <span className="font-medium w-4 text-center">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-orange-500">
                                                        <Plus className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div className="p-4 border-t bg-gray-50">
                                <div className="flex justify-between mb-4">
                                    <span className="text-gray-600">Total Amount</span>
                                    <span className="text-2xl font-bold">₹{cartTotal}</span>
                                </div>
                                <Button className="w-full py-4 text-lg" onClick={() => { toggleCart(); onCheckout(); }}>
                                    Proceed to Checkout
                                </Button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
