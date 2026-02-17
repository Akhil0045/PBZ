import React, { useState } from 'react';
import ReviewCard from './ReviewCard';
import RatingStars from './RatingStars';
import { motion } from 'framer-motion';

const MOCK_REVIEWS = [
    {
        id: 1,
        author: 'Sarah Johnson',
        rating: 5,
        date: '2 days ago',
        text: 'Absolutely delicious! The spicy chicken burger was perfectly cooked, and the fries were crispy. Will definitely order again.'
    },
    {
        id: 2,
        author: 'Michael Chen',
        rating: 4.5,
        date: '1 week ago',
        text: 'Great food and fast delivery. The packaging kept everything warm. Just wish there were more sauce options.'
    },
    {
        id: 3,
        author: 'Emily Davis',
        rating: 5,
        date: '2 weeks ago',
        text: 'The vegan bowl is a game changer! Fresh ingredients and amazing flavor profile. Highly recommended for healthy eaters.'
    }
];

const ReviewSection = () => {
    const [reviews] = useState(MOCK_REVIEWS);

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold text-gray-900 mb-4"
                    >
                        What Our Customers Say
                    </motion.h2>
                    <div className="flex justify-center items-center gap-2 mb-2">
                        <span className="text-2xl font-bold text-gray-900">4.8</span>
                        <RatingStars rating={4.8} size={24} />
                        <span className="text-gray-500">(128 reviews)</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reviews.map((review) => (
                        <ReviewCard key={review.id} review={review} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ReviewSection;
