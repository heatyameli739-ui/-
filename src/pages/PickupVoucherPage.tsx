import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, Phone, Navigation, Clock, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { useAuth } from '../AuthContext';
import { SealVerification } from '../components/SealVerification';
import { Button } from '@/components/ui/button';
import { LocationHeader } from '../components/LocationHeader';
import { toast } from 'sonner';

export const PickupVoucherPage: React.FC = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { orders, updateOrderStatus } = useAuth();
  
  const order = useMemo(() => orders.find(o => o.id === orderId) || orders[0], [orders, orderId]);

  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleConfirmPickup = () => {
    updateOrderStatus(order.id, 'completed');
    toast.success('取餐成功！感谢您支持环保。');
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-surface">
      <LocationHeader />

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-10">
          <button onClick={() => navigate('/profile')} className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-ink hover:bg-gray-50 transition-all">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-3xl font-bold">取餐凭证</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left Column: Voucher Card */}
          <div className="lg:col-span-3 space-y-8">
            <section className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-brand p-8 text-white text-center">
                <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-80 mb-4">取餐二维码</p>
                
                <div className="bg-white p-4 rounded-3xl inline-block mb-6 shadow-inner">
                  <QRCodeSVG 
                    value={`order:${order.id}:${order.voucherCode || '8866'}`}
                    size={200}
                    level="H"
                    includeMargin={false}
                    fgColor="#006B3F"
                  />
                </div>

                <h2 className="text-4xl font-display font-bold tracking-[0.2em] mb-4">{order.voucherCode || '8866'}</h2>
                
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold">
                  <Clock size={16} />
                  请在 {formatTime(timeLeft)} 内完成取餐
                </div>
              </div>
              
              <div className="p-8 space-y-8">
                <div className="flex items-center gap-4">
                  <img src={order.merchant.logo} alt="" className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <h3 className="text-xl font-bold text-ink">{order.merchant.name}</h3>
                    <p className="text-xs text-muted font-medium">{order.merchant.address}</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
                  {order.meals.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <span className="text-sm font-medium text-ink">{item.meal.name} x {item.quantity}</span>
                      <span className="text-sm font-bold text-ink">¥{item.meal.currentPrice * item.quantity}</span>
                    </div>
                  ))}
                  <div className="pt-4 border-t flex justify-between items-center">
                    <span className="text-sm font-bold">合计</span>
                    <span className="text-xl font-bold text-brand">¥{order.totalAmount}</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button 
                    onClick={handleConfirmPickup}
                    className="flex-1 bg-brand hover:bg-brand/90 rounded-full h-14 font-bold shadow-lg shadow-brand/20 gap-2"
                  >
                    <CheckCircle2 size={20} />
                    确认已取餐
                  </Button>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="text-safety" size={24} />
                <h3 className="text-xl font-bold">安全取餐指引</h3>
              </div>
              <SealVerification orderId={order.id} />
            </section>
          </div>

          {/* Right Column: Merchant Info & Map */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6">商家信息</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-muted shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-bold uppercase mb-1">取餐地址</p>
                    <p className="text-sm font-bold leading-relaxed">{order.merchant.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-muted shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-bold uppercase mb-1">联系电话</p>
                    <p className="text-sm font-bold">{order.merchant.phone}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Button variant="outline" className="rounded-full h-12 font-bold border-gray-200 gap-2">
                    <Phone size={18} />
                    联系商家
                  </Button>
                  <Button variant="outline" className="rounded-full h-12 font-bold border-gray-200 gap-2">
                    <Navigation size={18} />
                    导航去店
                  </Button>
                </div>
              </div>
            </section>

            <section className="bg-warning/5 rounded-[2.5rem] p-8 border border-warning/10">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="text-warning" size={24} />
                <h3 className="text-lg font-bold text-warning">取餐须知</h3>
              </div>
              <ul className="space-y-3 text-xs text-warning/80 font-medium leading-relaxed list-disc pl-4">
                <li>请在规定时间内到店取餐，超时将无法退款。</li>
                <li>取餐时请主动向店员出示取餐码。</li>
                <li>请核对餐品包装是否完好，封签是否完整。</li>
                <li>如遇餐品质量问题，请现场与商家沟通或联系客服。</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};
