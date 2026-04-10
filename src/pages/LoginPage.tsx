import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowLeft, Smartphone, ShieldCheck } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { toast } from 'sonner';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const from = (location.state as any)?.from?.pathname || '/';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 11) {
      toast.error('请输入正确的手机号');
      return;
    }
    if (code.length !== 4) {
      toast.error('请输入4位验证码');
      return;
    }

    setIsLoading(true);
    try {
      await login(phone);
      toast.success('登录成功');
      navigate(from, { replace: true });
    } catch (error) {
      toast.error('登录失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[3rem] p-10 shadow-xl border border-gray-100"
      >
        <button
          onClick={() => navigate(-1)}
          className="mb-8 p-3 hover:bg-gray-50 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-10"
        >
          <div className="w-16 h-16 bg-brand rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-brand/20">
            <ShoppingBag size={32} />
          </div>
          <h1 className="text-2xl font-bold text-ink">欢迎回来</h1>
          <p className="text-muted text-sm mt-2">登录尾餐侠，开启拯救美食之旅</p>
        </motion.div>

        <form onSubmit={handleLogin} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-2"
          >
            <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">手机号码</label>
            <div className="relative">
              <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
              <input
                type="tel"
                placeholder="请输入手机号"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-brand transition-all font-medium"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-2"
          >
            <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">验证码</label>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="4位验证码"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="flex-1 bg-gray-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-brand transition-all font-medium text-center tracking-[0.5em]"
              />
              <button
                type="button"
                className="px-6 bg-brand/10 text-brand rounded-2xl font-bold text-sm hover:bg-brand/20 transition-all whitespace-nowrap"
              >
                获取验证码
              </button>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            type="submit"
            disabled={isLoading}
            className="w-full bg-brand text-white py-4 rounded-2xl font-bold shadow-lg shadow-brand/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100"
          >
            {isLoading ? '登录中...' : '立即登录'}
          </motion.button>
        </form>

        <div className="mt-10 pt-8 border-t border-gray-100">
          <div className="flex items-center justify-center gap-2 text-xs text-muted">
            <ShieldCheck size={14} className="text-brand" />
            <span>登录即代表同意 <button className="text-brand font-bold">服务协议</button> 与 <button className="text-brand font-bold">隐私政策</button></span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
