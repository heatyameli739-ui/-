import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Settings, ShoppingBag, Heart, Star, MapPin, Info, ChevronRight, ShieldCheck, LogOut, MessageSquarePlus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockOrders } from '../data/mockData';
import { OrderCard } from '../components/OrderCard';
import { TabBar } from '../components/TabBar';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { LocationHeader } from '../components/LocationHeader';
import { Button } from '@/components/ui/button';
import { useAuth } from '../AuthContext';
import { toast } from 'sonner';
import { FeedbackModal } from '../components/FeedbackModal';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, orders, logout, isAuthenticated, rechargeBalance } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [isRechargeOpen, setIsRechargeOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState(50);
  const [rechargeMethod, setRechargeMethod] = useState<'wechat' | 'alipay'>('wechat');
  const [isRecharging, setIsRecharging] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location }, replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const filteredOrders = useMemo(() => {
    if (activeTab === 'all') return orders;
    if (activeTab === 'pickup') return orders.filter(o => o.status === 'ready_for_pickup');
    if (activeTab === 'completed') return orders.filter(o => o.status === 'completed');
    return [];
  }, [activeTab, orders]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    toast.success('已退出登录');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-surface">
      <LocationHeader />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar: User Info */}
          <div className="lg:col-span-1 space-y-6">
            <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 text-center">
              <div className="relative inline-block mb-6">
                <img src={user.avatar} alt="" className="w-24 h-24 rounded-full border-4 border-brand/10 mx-auto" />
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-brand rounded-full flex items-center justify-center text-white border-4 border-white">
                  <Star size={14} fill="currentColor" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-ink mb-1">{user.nickname}</h2>
              <p className="text-xs text-muted font-medium mb-8">加入尾餐侠已 128 天</p>
              
              <div className="grid grid-cols-2 gap-4 border-t pt-8">
                <div>
                  <p className="text-2xl font-bold text-brand">¥{user.balance}</p>
                  <p className="text-[10px] text-muted font-bold uppercase tracking-wider">余额</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-ink">{user.points}</p>
                  <p className="text-[10px] text-muted font-bold uppercase tracking-wider">积分</p>
                </div>
              </div>
              
              <Button 
                onClick={() => setIsRechargeOpen(true)}
                className="w-full mt-8 bg-brand hover:bg-brand/90 rounded-full h-12 font-bold shadow-lg shadow-brand/20"
              >
                立即充值
              </Button>
            </section>

            <section className="bg-white rounded-[2.5rem] p-4 shadow-sm border border-gray-100 overflow-hidden">
              <nav className="space-y-1">
                {[
                  { name: '我的订单', icon: ShoppingBag, path: '/profile' },
                  { name: '我的收藏', icon: Heart, path: '/favorites' },
                  { name: '意见反馈', icon: MessageSquarePlus, path: 'feedback' },
                  { name: '关于我们', icon: Info, path: '/about' },
                  { name: '法律条款', icon: ShieldCheck, path: '/legal' },
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => {
                      if (item.path === 'feedback') {
                        setIsFeedbackOpen(true);
                      } else {
                        navigate(item.path);
                      }
                    }}
                    className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                      location.pathname === item.path ? 'bg-brand/5 text-brand' : 'text-muted hover:bg-gray-50'
                    }`}
                  >
                    <item.icon size={18} />
                    {item.name}
                  </button>
                ))}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all"
                >
                  <LogOut size={18} />
                  退出登录
                </button>
              </nav>
            </section>
          </div>

          {/* Main Content: Orders */}
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">我的订单</h1>
              <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100">
                {[
                  { id: 'all', label: '全部' },
                  { id: 'pickup', label: '待取餐' },
                  { id: 'completed', label: '已完成' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                      activeTab === tab.id ? 'bg-brand text-white shadow-md' : 'text-muted hover:bg-gray-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="popLayout">
              {filteredOrders.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredOrders.map((order) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <OrderCard order={order} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-32 bg-white rounded-[2.5rem] shadow-sm border border-gray-100"
                >
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag size={32} className="text-subtle" />
                  </div>
                  <p className="text-muted font-medium">暂无相关订单</p>
                  <Button
                    onClick={() => navigate('/')}
                    variant="link"
                    className="mt-2 text-brand font-bold"
                  >
                    去发现美食
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Recharge Modal */}
      <AnimatePresence>
        {isRechargeOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRechargeOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-2xl overflow-hidden"
            >
              <h2 className="text-2xl font-bold mb-6">余额充值</h2>
              
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-bold text-muted mb-4">选择金额</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[20, 50, 100, 200, 500].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setRechargeAmount(amount)}
                        className={`py-3 rounded-xl font-bold transition-all ${
                          rechargeAmount === amount
                            ? 'bg-brand text-white shadow-lg shadow-brand/20'
                            : 'bg-gray-50 text-ink hover:bg-gray-100'
                        }`}
                      >
                        ¥{amount}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-bold text-muted mb-4">支付方式</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setRechargeMethod('wechat')}
                      className={`flex items-center justify-center gap-2 py-4 rounded-xl border-2 transition-all ${
                        rechargeMethod === 'wechat' ? 'border-brand bg-brand/5' : 'border-gray-100'
                      }`}
                    >
                      <div className="w-6 h-6 bg-green-500 rounded-md flex items-center justify-center text-white text-[10px] font-bold">W</div>
                      <span className="font-bold text-sm">微信支付</span>
                    </button>
                    <button
                      onClick={() => setRechargeMethod('alipay')}
                      className={`flex items-center justify-center gap-2 py-4 rounded-xl border-2 transition-all ${
                        rechargeMethod === 'alipay' ? 'border-brand bg-brand/5' : 'border-gray-100'
                      }`}
                    >
                      <div className="w-6 h-6 bg-blue-500 rounded-md flex items-center justify-center text-white text-[10px] font-bold">A</div>
                      <span className="font-bold text-sm">支付宝</span>
                    </button>
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    onClick={() => {
                      setIsRecharging(true);
                      setTimeout(() => {
                        rechargeBalance(rechargeAmount);
                        setIsRecharging(false);
                        setIsRechargeOpen(false);
                        toast.success(`成功充值 ¥${rechargeAmount}`);
                      }, 1500);
                    }}
                    disabled={isRecharging}
                    className="w-full bg-brand hover:bg-brand/90 rounded-full h-14 font-bold shadow-xl shadow-brand/20"
                  >
                    {isRecharging ? '正在支付...' : `立即支付 ¥${rechargeAmount}`}
                  </Button>
                  <button
                    onClick={() => setIsRechargeOpen(false)}
                    className="w-full mt-4 text-sm font-bold text-muted hover:text-ink transition-colors"
                  >
                    取消
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />
    </div>
  );
};
