import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X } from 'lucide-react';
import { useData } from '../../context/DataContext';

export function Toast() {
    const { toast, hideToast, toggleCart } = useData();

    return (
        <AnimatePresence>
            {toast && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                    className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-gray-900 text-white px-6 py-4 rounded-full shadow-2xl shadow-gray-900/30 min-w-[320px] justify-between cursor-pointer"
                    onClick={toggleCart}
                >
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-2 rounded-full">
                            <ShoppingBag className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <p className="font-bold text-sm">Added to Cart</p>
                            <p className="text-xs text-gray-300">{toast}</p>
                        </div>
                    </div>

                    <button className="text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors">
                        View Cart
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
