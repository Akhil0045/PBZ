import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const RatingStars = ({ rating, maxStars = 5, size = 16, color = "text-secondary" }) => {
    const stars = [];

    for (let i = 1; i <= maxStars; i++) {
        if (rating >= i) {
            stars.push(
                <Star key={i} size={size} className={`${color} fill-current`} />
            );
        } else if (rating >= i - 0.5) {
            stars.push(
                <div key={i} className="relative">
                    <Star size={size} className="text-gray-300 fill-current" />
                    <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                        <Star size={size} className={`${color} fill-current`} />
                    </div>
                </div>
            )
        } else {
            stars.push(
                <Star key={i} size={size} className="text-gray-300 fill-current" />
            );
        }
    }

    return <div className="flex gap-0.5">{stars}</div>;
};

export default RatingStars;
