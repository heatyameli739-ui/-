import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Share2, Heart, Star, MapPin, ShieldCheck, Clock, Phone, ChevronRight, MessageSquarePlus, Navigation, Info } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { toast } from 'sonner';
import { mockMerchants, mockReviews } from '../data/mockData';
import { QualificationModal } from '../modals/QualificationModal';
import { ReviewSubmitModal } from '../components/ReviewSubmitModal';
import { StarRating } from '../components/StarRating';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LocationHeader } from '../components/LocationHeader';
import { useAuth } from '../AuthContext';

export const MerchantDetailPage: React.FC = () => {
  const { merchantId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const merchant = useMemo(() => mockMerchants.find(m => m.id === merchantId), [merchantId]);
  const reviews = useMemo(() => mockReviews.filter(r => r.merchantId === merchantId), [merchantId]);
  
  const [isLiked, setIsLiked] = useState(false);
  const [isQualOpen, setIsQualOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  if (!merchant) return <div className="p-10 text-center">商家不存在</div>;

  const handleCheckout = (mealId: string) => {
    if (!isAuthenticated) {
      toast.error('请先登录后购买');
      navigate('/login', { state: { from: location } });
      return;
    }
    navigate(`/checkout/${mealId}`);
  };

  const handleWriteReview = () => {
    if (!isAuthenticated) {
      toast.error('请先登录后评价');
      navigate('/login', { state: { from: location } });
      return;
    }
    setIsReviewOpen(true);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: merchant.name,
        text: merchant.announcement,
        url: window.location.href,
      }).catch(() => {
        toast.error('分享失败');
      });
    } else {
      // Fallback
      navigator.clipboard.writeText(window.location.href);
      toast.success('链接已复制到剪贴板');
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <LocationHeader />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Merchant Info & Meals */}
          <div className="lg:col-span-2 space-y-12">
            {/* Cover & Basic Info */}
            <section className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100">
              <div className="relative h-80">
                <img
                  src={merchant.coverImage}
                  alt={merchant.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                  <div className="text-white">
                    <h1 className="text-4xl font-bold mb-2">{merchant.name}</h1>
                    <div className="flex items-center gap-4 text-sm font-medium opacity-90">
                      <div className="flex items-center gap-1 text-warning">
                        <Star className="w-4 h-4 fill-current" />
                        {merchant.rating}分
                      </div>
                      <span>月售 {merchant.monthlySales}+</span>
                      <span>人均 ¥{merchant.avgPrice}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setIsLiked(!isLiked)} className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all">
                      <Heart className={`w-6 h-6 ${isLiked ? 'fill-current text-red-500' : ''}`} />
                    </button>
                    <button onClick={handleShare} className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all">
                      <Share2 className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-ink">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-muted">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-muted font-bold uppercase tracking-wider">营业时间</p>
                      <p className="font-bold">{merchant.openTime} - {merchant.closeTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-ink">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-muted">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-muted font-bold uppercase tracking-wider">商家地址</p>
                      <p className="font-bold">{merchant.address}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-ink">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-muted">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-muted font-bold uppercase tracking-wider">联系电话</p>
                      <p className="font-bold">{merchant.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setIsQualOpen(true)} className="flex items-center gap-2 bg-trust/10 text-trust px-4 py-2 rounded-xl text-sm font-bold hover:bg-trust/20 transition-all">
                      <ShieldCheck className="w-5 h-5" />
                      查看商家资质
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Meal List */}
            <section>
              <h2 className="text-2xl font-bold mb-6">今日余量餐品</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {merchant.meals.map((meal, idx) => (
                  <motion.div
                    key={meal.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.02, shadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)" }}
                    className="bg-white p-4 rounded-3xl flex gap-6 shadow-sm border border-gray-100 relative overflow-hidden group transition-shadow duration-300"
                  >
                    <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                      <img
                        src={meal.image}
                        alt={meal.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="text-lg font-bold text-ink mb-1">{meal.name}</h3>
                        <p className="text-xs text-muted line-clamp-2">{meal.description}</p>
                      </div>
                      <div className="flex items-end justify-between">
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-brand">¥{meal.currentPrice}</span>
                            <span className="text-sm text-subtle line-through">¥{meal.originalPrice}</span>
                          </div>
                          <div className="text-[10px] text-muted mt-1 font-medium">已售 {meal.sales} 份</div>
                        </div>
                        <Button
                          onClick={() => handleCheckout(meal.id)}
                          className="bg-brand hover:bg-brand/90 rounded-full px-6 h-10 font-bold shadow-lg shadow-brand/20"
                        >
                          立即抢购
                        </Button>
                      </div>
                    </div>
                    {meal.stock < 5 && (
                      <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] px-3 py-1 rounded-bl-xl font-bold">
                        仅剩 {meal.stock} 份
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Reviews & Sidebar */}
          <div className="space-y-8">
            <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold">用户评价 ({reviews.length})</h2>
                <button
                  onClick={handleWriteReview}
                  className="text-brand text-sm flex items-center gap-1.5 font-bold hover:underline"
                >
                  <MessageSquarePlus size={18} />
                  写评价
                </button>
              </div>

              <div className="flex items-center gap-4 mb-10">
                <span className="text-5xl font-bold text-ink">{merchant.rating}</span>
                <div className="flex flex-col">
                  <StarRating rating={merchant.rating} size={16} />
                  <span className="text-xs text-muted mt-1 font-medium">基于 {reviews.length} 条真实评价</span>
                </div>
              </div>

              <div className="space-y-8">
                {reviews.slice(0, 5).map((review, idx) => (
                  <div key={review.id} className={`${idx !== 0 ? 'border-t pt-8' : ''}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <img src={review.userAvatar} alt="" className="w-10 h-10 rounded-full border-2 border-gray-50" />
                        <div>
                          <p className="text-sm font-bold text-ink">{review.userName}</p>
                          <StarRating rating={review.rating} size={10} />
                        </div>
                      </div>
                      <span className="text-[10px] text-subtle font-medium">{review.time}</span>
                    </div>
                    <p className="text-sm text-ink leading-relaxed mb-4">{review.content}</p>
                    {review.tags && review.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {review.tags.map(tag => (
                          <span key={tag} className="text-[10px] bg-gray-50 text-muted px-3 py-1 rounded-full font-medium border border-gray-100">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {reviews.length > 5 && (
                  <button className="w-full py-4 text-center text-trust text-sm font-bold hover:bg-gray-50 rounded-2xl transition-all flex items-center justify-center gap-2">
                    查看全部评价 <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </section>

            {/* Map & Location Details */}
            <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 space-y-6">
              <h2 className="text-xl font-bold">位置与交通</h2>
              <div className="aspect-video bg-gray-100 rounded-2xl relative flex items-center justify-center overflow-hidden">
                <MapPin size={40} className="text-brand/30 relative z-10" />
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/800/450')] opacity-40 mix-blend-multiply grayscale" />
                <button className="absolute bottom-4 left-4 right-4 bg-white py-3 rounded-xl shadow-lg text-sm font-bold text-ink hover:scale-105 transition-transform z-20">
                  在地图中打开
                </button>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-muted shrink-0">
                    <Navigation size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-bold uppercase mb-1">交通指引</p>
                    <p className="text-sm text-ink leading-relaxed">
                      距离地铁10号线团结湖站A口步行约500米。商场地下B2层设有停车场。
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-muted shrink-0">
                    <Info size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-bold uppercase mb-1">取餐提示</p>
                    <p className="text-sm text-ink leading-relaxed">
                      请到达店面后告知店员是“尾餐侠”订单，出示取餐码即可。
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <QualificationModal
        isOpen={isQualOpen}
        onClose={() => setIsQualOpen(false)}
        merchantName={merchant.name}
      />
      
      <ReviewSubmitModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        merchantName={merchant.name}
      />
    </div>
  );
};
