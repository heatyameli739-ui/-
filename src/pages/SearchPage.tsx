import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Clock, TrendingUp, ChevronRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockMerchants } from '../data/mockData';
import { MerchantCard } from '../components/MerchantCard';
import { LocationHeader } from '../components/LocationHeader';

export const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState(['水饺', '烘焙', '汉堡', '寿司']);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const hotSearches = ['牛角包', '三文鱼', '轻食', '麻婆豆腐', '冬阴功'];
  const categories = ['中餐', '西餐', '日料', '甜品', '饮品'];

  const results = useMemo(() => {
    if (!query.trim()) return [];
    let filtered = mockMerchants.filter(m => 
      m.name.includes(query) || 
      m.meals.some(meal => meal.name.includes(query))
    );

    if (activeFilter === 'rating') {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    } else if (activeFilter === 'sales') {
      filtered = [...filtered].sort((a, b) => b.monthlySales - a.monthlySales);
    }

    return filtered;
  }, [query, activeFilter]);

  const handleSearch = (q: string) => {
    setIsLoading(true);
    setQuery(q);
    if (q.trim() && !history.includes(q)) {
      setHistory([q, ...history.slice(0, 4)]);
    }
    setTimeout(() => setIsLoading(false), 400);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim()) {
      setIsLoading(true);
      const timer = setTimeout(() => setIsLoading(false), 300);
      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <LocationHeader />

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Search Input */}
        <div className="relative mb-8">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-muted">
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-brand/20 border-t-brand rounded-full animate-spin" />
            ) : (
              <Search size={24} />
            )}
          </div>
          <input
            type="text"
            value={query}
            onChange={onInputChange}
            placeholder="搜索商家、餐品或口味"
            className="w-full h-20 bg-white rounded-[2rem] pl-16 pr-20 text-xl font-medium shadow-xl shadow-black/5 border border-gray-100 focus:outline-none focus:ring-4 focus:ring-brand/10 transition-all"
            autoFocus
          />
          {query && (
            <button
              onClick={() => { setQuery(''); setIsLoading(false); }}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-muted hover:bg-gray-200 transition-all"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Quick Categories */}
        {!query && (
          <div className="flex gap-3 mb-12 overflow-x-auto pb-2 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => handleSearch(cat)}
                className="px-6 py-2 bg-white rounded-full text-sm font-bold border border-gray-100 text-muted hover:border-brand hover:text-brand transition-all whitespace-nowrap"
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {!query ? (
            <motion.div
              key="suggestions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12"
            >
              {/* History */}
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Clock size={20} className="text-muted" />
                    最近搜索
                  </h3>
                  <button onClick={() => setHistory([])} className="text-xs text-muted font-bold hover:text-brand transition-colors">清空</button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {history.map((item) => (
                    <button
                      key={item}
                      onClick={() => handleSearch(item)}
                      className="px-6 py-3 bg-white rounded-2xl text-sm font-medium shadow-sm border border-gray-100 hover:border-brand hover:text-brand transition-all"
                    >
                      {item}
                    </button>
                  ))}
                  {history.length === 0 && <p className="text-sm text-subtle italic">暂无搜索记录</p>}
                </div>
              </section>

              {/* Hot Searches */}
              <section>
                <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
                  <TrendingUp size={20} className="text-brand" />
                  热门搜索
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {hotSearches.map((item, idx) => (
                    <button
                      key={item}
                      onClick={() => handleSearch(item)}
                      className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-brand group transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-bold ${idx < 3 ? 'text-brand' : 'text-subtle'}`}>0{idx + 1}</span>
                        <span className="text-sm font-medium text-ink group-hover:text-brand">{item}</span>
                      </div>
                      <ChevronRight size={14} className="text-subtle group-hover:text-brand" />
                    </button>
                  ))}
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold">搜索结果 ({results.length})</h3>
                  <p className="text-sm text-muted">为您找到以下相关商家</p>
                </div>
                <div className="flex gap-2 bg-white p-1 rounded-xl border border-gray-100">
                  {[
                    { id: 'all', label: '综合' },
                    { id: 'rating', label: '评分最高' },
                    { id: 'sales', label: '销量最高' },
                  ].map(f => (
                    <button
                      key={f.id}
                      onClick={() => setActiveFilter(f.id)}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        activeFilter === f.id ? 'bg-brand text-white shadow-sm' : 'text-muted hover:bg-gray-50'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-32">
                  <div className="w-12 h-12 border-4 border-brand/20 border-t-brand rounded-full animate-spin mb-4" />
                  <p className="text-muted font-medium">正在搜索...</p>
                </div>
              ) : results.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {results.map((merchant, idx) => (
                    <motion.div
                      key={merchant.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <MerchantCard merchant={merchant} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[2.5rem] shadow-sm border border-gray-100">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag size={32} className="text-subtle" />
                  </div>
                  <h3 className="text-xl font-bold text-ink mb-2">未找到相关结果</h3>
                  <p className="text-muted">换个关键词试试吧</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
