import { Home, ShoppingBag, User } from 'lucide-react';
import { useData } from '../../context/DataContext';

export function BottomNav() {
    const { toggleCart, cart } = useData();
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-2 md:hidden z-40">
            <div className="flex justify-around items-center">
                <button className="p-2 flex flex-col items-center text-orange-500">
                    <Home className="w-6 h-6" />
                    <span className="text-[10px] font-medium">Home</span>
                </button>

                <button
                    onClick={toggleCart}
                    className="p-2 flex flex-col items-center text-gray-400 hover:text-orange-500 relative"
                >
                    <div className="relative">
                        <ShoppingBag className="w-6 h-6" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border border-white">
                                {cartCount}
                            </span>
                        )}
                    </div>
                    <span className="text-[10px] font-medium">Cart</span>
                </button>

                <button className="p-2 flex flex-col items-center text-gray-400 hover:text-orange-500">
                    <User className="w-6 h-6" />
                    <span className="text-[10px] font-medium">Profile</span>
                </button>
            </div>
        </div>
    );
}
