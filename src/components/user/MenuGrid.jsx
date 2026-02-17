import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES } from '../../data/mockData';
import { useData } from '../../context/DataContext';
import { ProductCard } from './ProductCard';

export function MenuGrid() {
    const { menu } = useData();
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredItems = activeCategory === 'all'
        ? menu
        : menu.filter(item => item.category === activeCategory);

    return (
        <div className='pb-20'>
            {/* Categories */}
            <div className="flex gap-3 overflow-x-auto pb-6 scrollbar-hide">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`
              whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300
              ${activeCategory === cat.id
                                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30 transform scale-105'
                                : 'bg-white text-orange-600 border border-orange-200 hover:border-primary-200 hover:text-primary-700 hover:bg-orange-50'}
            `}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                <AnimatePresence mode='popLayout'>
                    {filteredItems.map((item) => (
                        <ProductCard key={item.id} item={item} />
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
