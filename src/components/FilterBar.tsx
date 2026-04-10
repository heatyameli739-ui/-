import React from 'react';
import { motion } from 'motion/react';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterBarProps {
  activeFilters: { [key: string]: string };
  onFilterChange: (key: string, value: string) => void;
}

const filters = {
  distance: [
    { label: '全部', value: 'all' },
    { label: '500m内', value: '500' },
    { label: '1km内', value: '1000' },
    { label: '1-3km', value: '3000' },
  ],
  price: [
    { label: '全部', value: 'all' },
    { label: '10元以下', value: '10' },
    { label: '10-20元', value: '20' },
    { label: '20-30元', value: '30' },
  ],
  category: [
    { label: '全部', value: 'all' },
    { label: '中餐', value: '中餐' },
    { label: '西餐', value: '西餐' },
    { label: '烘焙', value: '烘焙' },
    { label: '日料', value: '日料' },
    { label: '轻食', value: '轻食' },
  ],
};

export const FilterBar: React.FC<FilterBarProps> = ({ activeFilters, onFilterChange }) => {
  return (
    <div className="flex flex-wrap gap-4">
      <div className="flex gap-2 bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
        {filters.category.map((opt) => (
          <motion.button
            key={opt.value}
            whileTap={{ scale: 0.95 }}
            onClick={() => onFilterChange('category', opt.value)}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
              activeFilters.category === opt.value
                ? 'bg-brand text-white shadow-lg shadow-brand/20'
                : 'text-muted hover:bg-gray-50'
            }`}
          >
            {opt.label}
          </motion.button>
        ))}
      </div>

      <div className="flex gap-2 bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
        {filters.distance.map((opt) => (
          <motion.button
            key={opt.value}
            whileTap={{ scale: 0.95 }}
            onClick={() => onFilterChange('distance', opt.value)}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
              activeFilters.distance === opt.value
                ? 'bg-brand text-white shadow-lg shadow-brand/20'
                : 'text-muted hover:bg-gray-50'
            }`}
          >
            {opt.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
};
