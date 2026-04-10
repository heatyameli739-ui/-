import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-ink text-white py-20 px-6 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center text-white">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">尾餐侠</span>
          </div>
          <p className="text-white/60 max-w-sm leading-relaxed">
            我们致力于减少食物浪费，连接商家与消费者，让每一份美食都能找到它的归宿。加入我们，一起为地球减负。
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6">关于我们</h4>
          <ul className="space-y-4 text-white/60 text-sm">
            <li><Link to="/about" className="hover:text-brand transition-colors">我们的使命</Link></li>
            <li><Link to="/about#join-us" className="hover:text-brand transition-colors">加入我们</Link></li>
            <li><Link to="/about#join-us" className="hover:text-brand transition-colors">联系我们</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">法律条款</h4>
          <ul className="space-y-4 text-white/60 text-sm">
            <li><Link to="/legal" className="hover:text-brand transition-colors">隐私政策</Link></li>
            <li><Link to="/legal" className="hover:text-brand transition-colors">服务协议</Link></li>
            <li><Link to="/legal" className="hover:text-brand transition-colors">退款说明</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-xs">
        <p>© 2026 尾餐侠 Meal Knight. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">微博</a>
          <a href="#" className="hover:text-white transition-colors">微信</a>
          <a href="#" className="hover:text-white transition-colors">小红书</a>
        </div>
      </div>
    </footer>
  );
};
