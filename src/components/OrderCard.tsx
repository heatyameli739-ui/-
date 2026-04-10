import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store, ChevronRight, MessageSquarePlus } from 'lucide-react';
import { motion } from 'motion/react';
import { Order } from '../types';
import { Button } from '@/components/ui/button';
import { ReviewSubmitModal } from './ReviewSubmitModal';
import { AfterSalesModal } from './AfterSalesModal';

interface OrderCardProps {
  order: Order;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
  const navigate = useNavigate();
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isAfterSalesOpen, setIsAfterSalesOpen] = useState(false);

  const statusMap = {
    pending_payment: { label: '待支付', color: 'bg-warning/10 text-warning' },
    ready_for_pickup: { label: '待取餐', color: 'bg-brand/10 text-brand' },
    completed: { label: '已完成', color: 'bg-safety/10 text-safety' },
    cancelled: { label: '已取消', color: 'bg-gray-100 text-muted' },
    refunding: { label: '退款中', color: 'bg-red-50 text-red-500' },
  };

  const status = statusMap[order.status];

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2" onClick={() => navigate(`/merchant/${order.merchant.id}`)}>
          <img src={order.merchant.logo} alt="" className="w-6 h-6 rounded-md object-cover" />
          <span className="text-sm font-bold text-ink">{order.merchant.name}</span>
          <ChevronRight className="w-4 h-4 text-subtle" />
        </div>
        <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${status.color}`}>{status.label}</span>
      </div>

      <div className="flex gap-3" onClick={() => navigate(order.status === 'ready_for_pickup' ? `/pickup/${order.id}` : '#')}>
        <img
          src={order.meals[0].meal.image}
          alt=""
          className="w-16 h-16 rounded-lg object-cover shrink-0"
          referrerPolicy="no-referrer"
        />
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="text-sm font-medium text-ink truncate">{order.meals[0].meal.name}</div>
          <div className="flex justify-between items-end">
            <span className="text-xs text-muted">共 {order.meals.length} 件商品</span>
            <span className="text-sm font-bold text-ink">实付 ¥{order.totalAmount}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-4">
        {order.status === 'ready_for_pickup' && (
          <>
            <Button variant="outline" size="sm" className="rounded-full h-8 text-xs border-gray-200">取消订单</Button>
            <Button
              size="sm"
              className="bg-brand hover:bg-brand/90 rounded-full h-8 text-xs font-bold"
              onClick={() => navigate(`/pickup/${order.id}`)}
            >
              查看取餐码
            </Button>
          </>
        )}
        {order.status === 'completed' && (
          <>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-muted hover:text-ink text-xs h-8"
              onClick={() => setIsAfterSalesOpen(true)}
            >
              申请售后
            </Button>
            <Button variant="outline" size="sm" className="rounded-full h-8 text-xs border-gray-200">再来一单</Button>
            <Button
              size="sm"
              className="bg-trust hover:bg-trust/90 rounded-full h-8 text-xs font-bold gap-1"
              onClick={() => setIsReviewOpen(true)}
            >
              <MessageSquarePlus size={12} />
              评价得积分
            </Button>
          </>
        )}
        {order.status === 'cancelled' && (
          <Button size="sm" className="bg-brand hover:bg-brand/90 rounded-full h-8 text-xs font-bold">重新购买</Button>
        )}
      </div>

      <ReviewSubmitModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        merchantName={order.merchant.name}
        mealName={order.meals[0].meal.name}
      />

      <AfterSalesModal
        isOpen={isAfterSalesOpen}
        onClose={() => setIsAfterSalesOpen(false)}
        order={order}
      />
    </div>
  );
};
