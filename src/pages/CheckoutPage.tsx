import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Store, Star, Clock, Info, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockMerchants } from '../data/mockData';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { LocationHeader } from '../components/LocationHeader';
import { useAuth } from '../AuthContext';
import { Order } from '../types';

export const CheckoutPage: React.FC = () => {
  const { mealId } = useParams();
  const navigate = useNavigate();
  const { user, addOrder, rechargeBalance } = useAuth();
  
  const merchant = useMemo(() => mockMerchants.find(m => m.meals.some(meal => meal.id === mealId)), [mealId]);
  const meal = useMemo(() => merchant?.meals.find(m => m.id === mealId), [merchant, mealId]);

  const [selectedTime, setSelectedTime] = useState('19:30');
  const [paymentMethod, setPaymentMethod] = useState<'wechat' | 'alipay' | 'balance'>('wechat');
  const [isPaying, setIsPaying] = useState(false);

  if (!merchant || !meal) return <div className="p-10 text-center">餐品不存在</div>;

  const fees = {
    mealPrice: meal.currentPrice,
    serviceFee: 0.5,
    packingFee: 1.0,
    total: meal.currentPrice + 0.5 + 1.0,
    discount: meal.originalPrice - meal.currentPrice,
  };

  const handlePay = () => {
    if (paymentMethod === 'balance' && user && user.balance < fees.total) {
      toast.error('余额不足，请先充值或使用其他支付方式');
      return;
    }

    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      
      const newOrder: Order = {
        id: `o_${Date.now()}`,
        status: 'ready_for_pickup',
        merchant: merchant,
        meals: [{ meal: meal, quantity: 1 }],
        totalAmount: fees.total,
        discountAmount: fees.discount,
        createTime: new Date().toISOString(),
        pickupTime: selectedTime,
        pickupCode: Math.random().toString(36).substring(2, 8).toUpperCase(),
      };

      addOrder(newOrder);
      
      if (paymentMethod === 'balance') {
        rechargeBalance(-fees.total);
      }

      toast.success('支付成功');
      navigate(`/pickup/${newOrder.id}`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-surface">
      <LocationHeader />

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-ink hover:bg-gray-50 transition-all">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-3xl font-bold">确认订单</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Left Column: Order Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Meal Info */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-brand">
                  <Store size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-ink">{merchant.name}</h2>
                  <p className="text-xs text-muted font-medium">{merchant.address}</p>
                </div>
              </div>

              <div className="flex gap-8">
                <div className="w-40 h-40 rounded-2xl overflow-hidden shrink-0">
                  <img
                    src={meal.image}
                    alt={meal.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-ink">{meal.name}</h3>
                    <span className="text-xl font-bold text-ink">¥{meal.currentPrice}</span>
                  </div>
                  <p className="text-sm text-muted mb-6">{meal.description}</p>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-brand/10 text-brand border-none px-3 py-1">余量抢购</Badge>
                    <Badge className="bg-safety/10 text-safety border-none px-3 py-1">立省¥{fees.discount.toFixed(1)}</Badge>
                  </div>
                </div>
              </div>
            </motion.section>
            
            {/* Pickup Time */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100"
            >
              <h3 className="text-xl font-bold text-ink mb-6">选择取餐时间</h3>
              <div className="flex flex-wrap gap-4">
                {['19:00', '19:30', '20:00', '20:30', '21:00'].map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`px-8 py-4 rounded-2xl text-sm font-bold transition-all ${
                      selectedTime === time
                        ? 'bg-brand text-white shadow-xl shadow-brand/20'
                        : 'bg-gray-50 text-ink border border-gray-100 hover:bg-gray-100'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
              <div className="mt-8 bg-warning/5 p-4 rounded-2xl flex gap-3 items-start">
                <Clock className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                <p className="text-sm text-warning leading-relaxed font-medium">
                  请在预约时间前后30分钟内到店取餐。由于是余量餐品，超时未取将无法退款，请合理安排时间。
                </p>
              </div>
            </motion.section>

            {/* Payment Method */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100"
            >
              <h3 className="text-xl font-bold text-ink mb-8">支付方式</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button 
                  onClick={() => setPaymentMethod('wechat')} 
                  className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${
                    paymentMethod === 'wechat' ? 'border-brand bg-brand/5' : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-xl font-bold">W</div>
                    <div className="text-left">
                      <p className="font-bold">微信支付</p>
                      <p className="text-xs text-muted">推荐使用</p>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'wechat' ? 'border-brand' : 'border-gray-300'}`}>
                    {paymentMethod === 'wechat' && <div className="w-3 h-3 bg-brand rounded-full" />}
                  </div>
                </button>
                <button 
                  onClick={() => setPaymentMethod('alipay')} 
                  className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${
                    paymentMethod === 'alipay' ? 'border-brand bg-brand/5' : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-xl font-bold">A</div>
                    <div className="text-left">
                      <p className="font-bold">支付宝</p>
                      <p className="text-xs text-muted">支付更便捷</p>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'alipay' ? 'border-brand' : 'border-gray-300'}`}>
                    {paymentMethod === 'alipay' && <div className="w-3 h-3 bg-brand rounded-full" />}
                  </div>
                </button>

                <button 
                  onClick={() => setPaymentMethod('balance')} 
                  className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${
                    paymentMethod === 'balance' ? 'border-brand bg-brand/5' : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white text-xl font-bold">B</div>
                    <div className="text-left">
                      <p className="font-bold">余额支付</p>
                      <p className="text-xs text-muted">可用余额: ¥{user?.balance || 0}</p>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'balance' ? 'border-brand' : 'border-gray-300'}`}>
                    {paymentMethod === 'balance' && <div className="w-3 h-3 bg-brand rounded-full" />}
                  </div>
                </button>
              </div>
            </motion.section>
          </div>

          {/* Right Column: Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8 sticky top-32"
          >
            <section className="bg-white rounded-[2rem] p-8 shadow-xl border border-gray-100">
              <h3 className="text-xl font-bold mb-8">费用明细</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-muted font-medium">
                  <span>餐品金额</span>
                  <span className="text-ink">¥{fees.mealPrice}</span>
                </div>
                <div className="flex justify-between text-muted font-medium">
                  <div className="flex items-center gap-1.5">
                    平台服务费 <Info className="w-4 h-4 opacity-50" />
                  </div>
                  <span className="text-ink">¥{fees.serviceFee}</span>
                </div>
                <div className="flex justify-between text-muted font-medium">
                  <span>打包费</span>
                  <span className="text-ink">¥{fees.packingFee}</span>
                </div>
                <div className="pt-4 border-t flex justify-between items-center">
                  <span className="text-lg font-bold">实付金额</span>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-brand">¥{fees.total.toFixed(1)}</p>
                    <p className="text-xs text-safety font-bold">已优惠 ¥{fees.discount.toFixed(1)}</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handlePay}
                disabled={isPaying}
                className="w-full bg-brand hover:bg-brand/90 text-white rounded-full h-16 text-lg font-bold shadow-xl shadow-brand/20"
              >
                {isPaying ? '正在安全支付...' : '立即支付'}
              </Button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-muted">
                <ShieldCheck size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">支付安全由尾餐侠保障</span>
              </div>
            </section>

            {/* Environmental Impact */}
            <section className="bg-safety/5 rounded-[2rem] p-6 border border-safety/10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-safety rounded-xl flex items-center justify-center text-white">
                  <CheckCircle2 size={20} />
                </div>
                <p className="font-bold text-safety">环保贡献</p>
              </div>
              <p className="text-xs text-safety/80 leading-relaxed font-medium">
                通过抢购这一份余量餐品，你成功减少了约 <span className="font-bold">0.8kg</span> 的碳排放。感谢你为地球做出的贡献！
              </p>
            </section>
          </motion.div>
        </div>
      </main>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isPaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-16 h-16 border-4 border-white border-t-transparent rounded-full mb-6"
            />
            <p className="text-xl font-bold tracking-widest">正在处理您的订单...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
