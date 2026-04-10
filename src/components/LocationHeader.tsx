import React, { useState, useEffect } from 'react';
import { MapPin, ChevronDown, Search, User, ShoppingBag, Heart } from 'lucide-react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../AuthContext';

export const LocationHeader: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [address, setAddress] = useState('定位中...');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            // In a real app, we'd use reverse geocoding here
            // For now, we'll simulate the address but using real coordinates
            const { latitude, longitude } = position.coords;
            console.log(`Real coordinates: ${latitude}, ${longitude}`);
            setAddress('西安交通大学兴庆校区附近');
            setStatus('success');
          } catch (error) {
            setAddress('定位失败');
            setStatus('error');
          }
        },
        () => {
          setAddress('无法获取位置');
          setStatus('error');
        }
      );
    } else {
      setAddress('浏览器不支持定位');
      setStatus('error');
    }
  }, []);

  const navLinks = [
    { name: '发现', path: '/', icon: ShoppingBag },
    { name: '搜索', path: '/search', icon: Search },
    { name: '收藏', path: '/favorites', icon: Heart },
    { name: isAuthenticated ? '我的' : '登录', path: isAuthenticated ? '/profile' : '/login', icon: User },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 h-20">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        {/* Logo & Location */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand/20">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight text-brand">尾餐侠</span>
          </Link>

          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full cursor-pointer hover:bg-gray-100 transition-colors">
            <MapPin className="w-4 h-4 text-brand" />
            <span className="text-sm font-medium text-ink max-w-[200px] truncate">{address}</span>
            <ChevronDown className="w-4 h-4 text-muted" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  isActive 
                    ? 'bg-brand text-white shadow-lg shadow-brand/20' 
                    : 'text-muted hover:text-ink hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
