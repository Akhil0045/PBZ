import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui';



const HERO_CONTENT = [
    {
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1920&q=80", // Cheesy Pizza
        badge: "🔥 Hot & Cheesy",
        title: "Slice of",
        highlight: "Happiness",
        description: "Freshly baked pizzas loaded with premium toppings and oozing cheese, delivered hot."
    },
    {
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1920&q=80", // Juicy Burger
        badge: "🍔 Juicy & Big",
        title: "Bite Into the",
        highlight: "Best Burgers",
        description: "Smoked patties, fresh veggies, and our secret sauce in a soft toasted bun."
    },
    {
        image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=1920&q=80", // Rolls/Wraps
        badge: "🌯 Loaded Rolls",
        title: "Flavor In",
        highlight: "Every Bite",
        description: "Stuffed with grilled goodness and zesty sauces, perfect for a quick hunger fix."
    },
    {
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=1920&q=80", // Parathas/Desi
        badge: "🥘 Desi Cravings",
        title: "Hot Stuffed",
        highlight: "Parathas",
        description: "Served with butter and curd, just like mom makes them. Comfort food at its best."
    }
];

export function Hero() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % HERO_CONTENT.length);
        }, 6000); // 6 seconds per slide
        return () => clearInterval(timer);
    }, []);

    const content = HERO_CONTENT[currentIndex];

    return (
        <div className="relative h-[600px] mb-12 rounded-3xl overflow-hidden shadow-2xl mx-auto group bg-gray-900">
            {/* Background Slider */}
            <AnimatePresence initial={false}>
                <motion.img
                    key={currentIndex}
                    src={content.image}
                    alt="Fast Food Cravings"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </AnimatePresence>

            {/* Strong Dark Gradient for Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent flex flex-col justify-center px-8 md:px-16 z-10">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: -25 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 25 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="max-w-xl text-white space-y-7 drop-shadow-2xl"
                    >
                        <motion.span 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block px-5 py-2 rounded-full bg-primary-600 text-white text-sm font-extrabold tracking-wider uppercase shadow-lg shadow-primary-600/40"
                        >
                            {content.badge}
                        </motion.span>
                        
                        <h1 className="text-6xl md:text-8xl font-extrabold leading-tight tracking-tight text-secondary-500">
                            {content.title} <br />
                            <span className="text-secondary-500">
                                {content.highlight}
                            </span>
                        </h1>
                        
                        <p className="text-xl md:text-2xl text-orange-200 max-w-lg leading-relaxed font-semibold">
                            {content.description}
                        </p>
                        
                        <div className="flex gap-4 pt-4">
                            <motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-primary-600 hover:bg-primary-500 text-white text-lg rounded-full px-10 py-4 font-bold shadow-xl shadow-primary-900/30 transition-all duration-300"
                            >
                                Order Now
                            </motion.button>
                            
                            <Button size="lg" variant="secondary" className="bg-white/10 text-white border-2 border-white/30 hover:bg-white/20 hover:border-white rounded-full px-10 py-4 text-lg font-bold backdrop-blur-md">
                                View Menu
                            </Button>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
