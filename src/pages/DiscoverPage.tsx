import React, { useState, useMemo, useEffect } from 'react';
import { LocationHeader } from '../components/LocationHeader';
import { FilterBar } from '../components/FilterBar';
import { MerchantCard } from '../components/MerchantCard';
import { mockMerchants } from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Map as MapIcon, Grid, List, ShoppingBag } from 'lucide-react';

import { Link, useNavigate } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { ArrowUp } from 'lucide-react';

export const DiscoverPage: React.FC = () => {
  const navigate = useNavigate();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [activeFilters, setActiveFilters] = useState({
    distance: 'all',
    price: 'all',
    category: 'all',
  });
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoading, setIsLoading] = useState(false);

  const handleFilterChange = (key: string, value: string) => {
    setIsLoading(true);
    setActiveFilters((prev) => ({ ...prev, [key]: value }));
    setTimeout(() => setIsLoading(false), 400);
  };

  const handleSortChange = (value: string) => {
    setIsLoading(true);
    setSortBy(value);
    setTimeout(() => setIsLoading(false), 400);
  };

  const filteredMerchants = useMemo(() => {
    let result = mockMerchants.filter((m) => {
      const distMatch = activeFilters.distance === 'all' || m.distance <= parseInt(activeFilters.distance);
      const priceMatch = activeFilters.price === 'all' || m.avgPrice <= parseInt(activeFilters.price);
      const catMatch = activeFilters.category === 'all' || m.category === activeFilters.category;
      return distMatch && priceMatch && catMatch;
    });

    if (sortBy === 'distance') {
      result = [...result].sort((a, b) => a.distance - b.distance);
    } else if (sortBy === 'rating') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'sales') {
      result = [...result].sort((a, b) => b.monthlySales - a.monthlySales);
    }

    return result;
  }, [activeFilters, sortBy]);

  return (
    <div className="min-h-screen bg-surface">
      <LocationHeader />
      
      {/* Hero Section */}
      <section className="bg-brand text-white py-12 md:py-20 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-[1.1] tracking-tight">
              拯救美食，<br className="hidden sm:block" />
              <span className="text-white/80">从这一餐开始</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 font-medium leading-relaxed max-w-2xl break-keep">
              发现周边商家的余量惊喜，以极低的价格享受高品质美食，同时减少食物浪费。
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('merchants-grid')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-brand px-10 py-4 rounded-full font-bold text-lg shadow-xl shadow-black/10 hover:scale-105 active:scale-95 transition-all"
              >
                立即探索
              </button>
              <button 
                onClick={() => navigate('/about#join-us')}
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 active:scale-95 transition-all"
              >
                成为合作伙伴
              </button>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
          <motion.img
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            src="https://picsum.photos/seed/food-hero/800/800"
            alt="Hero Food"
            className="w-full h-full object-cover rounded-l-[100px] shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      <main id="merchants-grid" className="max-w-7xl mx-auto px-6 py-12">
        {/* Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <FilterBar activeFilters={activeFilters} onFilterChange={handleFilterChange} />
            <div className="flex gap-2 bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
              {[
                { id: 'default', label: '综合' },
                { id: 'distance', label: '距离最近' },
                { id: 'rating', label: '评分最高' },
                { id: 'sales', label: '销量最高' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleSortChange(s.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                    sortBy === s.id ? 'bg-brand text-white shadow-md' : 'text-muted hover:bg-gray-50'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-white p-1 rounded-xl shadow-sm border border-gray-100">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-brand text-white shadow-md' : 'text-muted hover:bg-gray-50'}`}
            >
              <Grid size={20} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-brand text-white shadow-md' : 'text-muted hover:bg-gray-50'}`}
            >
              <List size={20} />
            </button>
            <div className="w-px h-6 bg-gray-100 mx-1" />
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-brand hover:bg-brand/5 rounded-lg transition-all">
              <MapIcon size={18} />
              地图模式
            </button>
          </div>
        </div>

        {/* Merchant Grid */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-surface/50 backdrop-blur-sm z-10 rounded-3xl"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-brand/20 border-t-brand rounded-full animate-spin" />
                  <p className="text-sm font-bold text-brand">正在寻找美食...</p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <AnimatePresence mode="popLayout">
            {filteredMerchants.length > 0 ? (
              <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                {filteredMerchants.map((merchant, idx) => (
                  <motion.div
                    key={merchant.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                  >
                    <MerchantCard merchant={merchant} horizontal={viewMode === 'list'} />
                  </motion.div>
                ))}
              </div>
            ) : !isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-32 text-muted bg-white rounded-3xl shadow-sm border border-gray-100"
              >
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                  <Search size={40} className="text-subtle" />
                </div>
                <h3 className="text-xl font-bold text-ink mb-2">未找到匹配商家</h3>
                <p className="text-muted mb-8">尝试调整筛选条件或搜索其他区域</p>
                <button
                  onClick={() => {
                    setIsLoading(true);
                    setActiveFilters({ distance: 'all', price: 'all', category: 'all' });
                    setSortBy('default');
                    setTimeout(() => setIsLoading(false), 400);
                  }}
                  className="bg-brand text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-brand/20 hover:scale-105 transition-transform"
                >
                  清除所有筛选
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />

      {/* Floating Action Buttons */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-14 h-14 bg-white text-brand rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50 border border-gray-100"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
