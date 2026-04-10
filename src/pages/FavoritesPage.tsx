import React from 'react';
import { LocationHeader } from '../components/LocationHeader';
import { motion } from 'motion/react';
import { Heart, ShoppingBag } from 'lucide-react';
import { mockMerchants } from '../data/mockData';
import { MerchantCard } from '../components/MerchantCard';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const FavoritesPage: React.FC = () => {
  const navigate = useNavigate();
  // For demo, let's say the first two merchants are favorites
  const favoriteMerchants = mockMerchants.slice(0, 2);

  return (
    <div className="min-h-screen bg-surface">
      <LocationHeader />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl font-bold">我的收藏</h1>
          <p className="text-muted font-medium">共 {favoriteMerchants.length} 家收藏商家</p>
        </div>

        {favoriteMerchants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {favoriteMerchants.map((merchant) => (
              <MerchantCard key={merchant.id} merchant={merchant} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[3rem] shadow-sm border border-gray-100">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <Heart size={40} className="text-subtle" />
            </div>
            <h2 className="text-xl font-bold text-ink mb-2">暂无收藏商家</h2>
            <p className="text-muted mb-8">发现心仪的商家，点击爱心收藏吧</p>
            <Button
              onClick={() => navigate('/')}
              className="bg-brand text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-brand/20 hover:scale-105 transition-transform"
            >
              去探索美食
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};
