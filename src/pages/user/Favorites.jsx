import React from 'react';
import { useData } from '../../context/DataContext';
import { ProductCard } from '../../components/user/ProductCard';
import { Link } from 'react-router-dom';
import { Heart, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui';

export default function Favorites() {
    const { menu, favorites } = useData();
    const favoriteItems = menu.filter(item => favorites.includes(item.id));

    return (
        <div className="space-y-6 pb-20">
            <div className="flex items-center gap-4">
                <Link to="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <ArrowLeft className="w-6 h-6 text-gray-600" />
                </Link>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <Heart className="w-6 h-6 text-red-500 fill-red-500" /> Favorites
                </h1>
            </div>

            {favoriteItems.length === 0 ? (
                <div className="text-center py-20">
                    <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 text-red-300">
                        <Heart size={40} />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">No favorites yet</h2>
                    <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                        Start exploring our menu and save your favorite delicious items here!
                    </p>
                    <Link to="/">
                        <Button className="px-8">
                            Explore Menu
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favoriteItems.map(item => (
                        <ProductCard key={item.id} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
}
