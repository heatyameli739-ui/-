import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  onRatingChange?: (rating: number) => void;
  size?: number;
  interactive?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  onRatingChange,
  size = 24,
  interactive = false,
}) => {
  return (
    <div className="flex gap-1">
      {Array.from({ length: maxRating }).map((_, i) => {
        const starValue = i + 1;
        const isFilled = starValue <= rating;
        
        return (
          <motion.button
            key={i}
            type="button"
            whileTap={interactive ? { scale: 0.8 } : {}}
            onClick={() => interactive && onRatingChange?.(starValue)}
            className={`${interactive ? 'cursor-pointer' : 'cursor-default'} focus:outline-none`}
          >
            <Star
              size={size}
              className={`${
                isFilled ? 'fill-warning text-warning' : 'text-gray-300'
              } transition-colors duration-200`}
            />
          </motion.button>
        );
      })}
    </div>
  );
};
