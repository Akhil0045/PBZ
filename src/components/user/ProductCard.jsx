import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Check, Heart } from 'lucide-react';
import { Button } from '../ui';
import { useData } from '../../context/DataContext';

export function ProductCard({ item }) {
    const { addToCart, updateQuantity, cart, favorites, toggleFavorite } = useData();
    const [isAdded, setIsAdded] = useState(false);

    const cartItem = cart.find(i => i.id === item.id);
    const quantity = cartItem ? cartItem.quantity : 0;
    const isFavorite = favorites.includes(item.id);

    const handleAdd = () => {
        addToCart(item);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
        >
            <div className={`relative bg-white rounded-3xl p-4 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 group overflow-hidden h-full flex flex-col ${!item.inStock ? 'opacity-75 grayscale-[0.5]' : ''}`}>

                {/* badges */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                    {item.popular && (
                        <span className="px-3 py-1 rounded-full bg-secondary-500 text-white text-[10px] font-bold shadow-lg shadow-secondary-500/30 uppercase tracking-wide">
                            Best Seller
                        </span>
                    )}
                    {item.isVegetarian ? (
                        <span className="self-start px-2 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-bold border border-green-200">
                            VEG
                        </span>
                    ) : (
                        <span className="self-start px-2 py-1 rounded-full bg-red-100 text-red-700 text-[10px] font-bold border border-red-200">
                            NON-VEG
                        </span>
                    )}
                </div>

                <button
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-110 transition-transform active:scale-90"
                >
                    <Heart
                        className={`w-5 h-5 transition-colors ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                    />
                </button>

                {/* Image Zoom Effect */}
                <div className="h-48 rounded-2xl overflow-hidden mb-4 bg-gray-100 relative">
                    <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {!item.inStock && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-[2px]">
                            <span className="text-white font-bold text-lg border-2 border-white px-4 py-2 rounded-lg transform -rotate-12">
                                SOLD OUT
                            </span>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col">
                    <div className="mb-2">
                        <h3 className="font-bold text-lg text-orange-600 leading-tight mb-1">{item.name}</h3>
                        <p className="text-xs text-orange-800/70 line-clamp-2">{item.description}</p>
                    </div>

                    <div className="mt-auto pt-4 flex items-end justify-between">
                        <div>
                            <p className="text-xs text-orange-400 mb-0.5">Price</p>
                            <p className="text-xl font-bold text-orange-600">₹{item.price}</p>
                        </div>

                        {item.inStock ? (
                            quantity === 0 ? (
                                <Button
                                    onClick={handleAdd}
                                    className={`rounded-xl shadow-lg transition-all duration-300 ${isAdded ? 'bg-green-600 hover:bg-green-700 shadow-green-600/20 text-white' : 'bg-primary-600 hover:bg-primary-700 text-white shadow-primary-600/20'}`}
                                    size="sm"
                                >
                                    <AnimatePresence mode="wait">
                                        {isAdded ? (
                                            <motion.div
                                                key="added"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="flex items-center"
                                            >
                                                Added <Check className="w-4 h-4 ml-1" />
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="add"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="flex items-center"
                                            >
                                                Add <Plus className="w-4 h-4 ml-1" />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </Button>
                            ) : (
                                <div className="flex items-center gap-3 bg-orange-600 text-white p-1 rounded-xl shadow-lg">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="font-bold text-sm min-w-[1.2rem] text-center">{quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                            )
                        ) : (
                            <Button disabled variant="secondary" size="sm" className="opacity-50">
                                Unavailable
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
