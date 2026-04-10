import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, ShieldCheck, Store, Clock, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { Merchant } from '../types';

interface MerchantCardProps {
  merchant: Merchant;
  horizontal?: boolean;
}

export const MerchantCard: React.FC<MerchantCardProps> = ({ merchant, horizontal = false }) => {
  const navigate = useNavigate();
  const totalStock = merchant.meals.reduce((acc, m) => acc + m.stock, 0);

  if (horizontal) {
    return (
      <motion.div
        whileHover={{ y: -4, shadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)" }}
        whileTap={{ scale: 0.99 }}
        onClick={() => navigate(`/merchant/${merchant.id}`)}
        className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100 flex h-48 cursor-pointer group transition-all duration-300"
      >
        <div className="w-1/3 relative overflow-hidden">
          <img
            src={merchant.coverImage}
            alt={merchant.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 text-ink text-xs font-bold shadow-lg">
            <MapPin className="w-3.5 h-3.5 text-brand" />
            {merchant.distance}m
          </div>
        </div>
        
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-ink group-hover:text-brand transition-colors">{merchant.name}</h3>
                <span className="bg-brand/10 text-brand px-2 py-0.5 rounded text-[10px] font-bold">{merchant.category}</span>
              </div>
              <div className="flex items-center gap-1 text-warning font-bold">
                <Star className="w-4 h-4 fill-current" />
                {merchant.rating}
              </div>
            </div>
            <p className="text-sm text-muted line-clamp-2 mb-4">{merchant.announcement || merchant.address}</p>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs text-muted">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {merchant.openTime}-{merchant.closeTime}
              </div>
              <div className="flex items-center gap-1.5 bg-warning/10 text-warning px-2 py-0.5 rounded font-bold">
                仅限自取
              </div>
              <div className="flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5" />
                月售 {merchant.monthlySales}+
              </div>
            </div>
            <div className={`px-4 py-2 rounded-full text-sm font-bold ${totalStock > 0 ? 'bg-brand text-white' : 'bg-gray-100 text-muted'}`}>
              {totalStock > 0 ? `抢购中 · 剩 ${totalStock} 份` : '已抢光'}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -8, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/merchant/${merchant.id}`)}
      className="bg-white rounded-[2rem] shadow-sm overflow-hidden border border-gray-100 flex flex-col h-full cursor-pointer group transition-all duration-300"
    >
      {/* Cover Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={merchant.coverImage}
          alt={merchant.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 text-ink text-xs font-bold shadow-lg">
            <MapPin className="w-3.5 h-3.5 text-brand" />
            {merchant.distance}m
          </div>
          {merchant.verified && (
            <div className="bg-safety px-3 py-1.5 rounded-full text-white text-[10px] font-bold shadow-lg flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              已核验
            </div>
          )}
        </div>

        {/* Stock Indicator */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className={`w-full py-2.5 rounded-2xl backdrop-blur-md flex items-center justify-center gap-2 text-sm font-bold shadow-xl ${
            totalStock > 0 
              ? 'bg-brand/90 text-white' 
              : 'bg-gray-900/80 text-white/60'
          }`}>
            <ShoppingBag size={16} />
            {totalStock > 0 ? `今日剩余 ${totalStock} 份` : '今日已抢光'}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-ink group-hover:text-brand transition-colors truncate pr-2">{merchant.name}</h3>
          <div className="flex items-center gap-1 text-warning font-bold shrink-0">
            <Star className="w-4 h-4 fill-current" />
            {merchant.rating}
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-muted mb-6">
          <span className="bg-brand/10 text-brand px-2 py-0.5 rounded font-bold">{merchant.category}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <span className="bg-warning/10 text-warning px-2 py-0.5 rounded font-bold">仅限自取</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <span>月售 {merchant.monthlySales}+</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <span>人均 ¥{merchant.avgPrice}</span>
        </div>

        {/* Meal Preview */}
        <div className="mt-auto space-y-3">
          {merchant.meals.slice(0, 1).map((meal) => (
            <div key={meal.id} className="bg-gray-50 rounded-2xl p-3 flex items-center gap-3">
              <img
                src={meal.image}
                alt={meal.name}
                className="w-12 h-12 rounded-xl object-cover shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-ink truncate">{meal.name}</div>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-sm font-bold text-brand">¥{meal.currentPrice}</span>
                  <span className="text-[10px] text-subtle line-through">¥{meal.originalPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
