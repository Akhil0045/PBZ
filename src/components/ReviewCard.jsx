import React from 'react';
import RatingStars from './RatingStars';
import { motion } from 'framer-motion';

const ReviewCard = ({ review }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300"
        >
            <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                    {review.author.charAt(0)}
                </div>
                <div>
                    <h4 className="font-semibold text-gray-900">{review.author}</h4>
                    <span className="text-sm text-gray-500">{review.date}</span>
                </div>
            </div>
            <RatingStars rating={review.rating} size={18} />
            <p className="mt-3 text-gray-600 leading-relaxed font-light">
                {review.text}
            </p>
        </motion.div>
    );
};

export default ReviewCard;
