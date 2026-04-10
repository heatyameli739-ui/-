import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, AlertCircle, MessageSquare, Phone, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Order } from '../types';
import { toast } from 'sonner';

interface AfterSalesModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
}

export const AfterSalesModal: React.FC<AfterSalesModalProps> = ({
  isOpen,
  onClose,
  order,
}) => {
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const reasons = [
    '餐品质量问题',
    '餐品与描述不符',
    '未取到餐品',
    '商家态度问题',
    '其他原因',
  ];

  const handleSubmit = () => {
    if (!reason) {
      toast.error('请选择申请原因');
      return;
    }
    if (description.length < 10) {
      toast.error('请详细描述您遇到的问题（不少于10个字）');
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('售后申请已提交，客服将在24小时内联系您');
      onClose();
      // Reset
      setReason('');
      setDescription('');
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md h-[85vh] p-0 flex flex-col rounded-t-3xl border-none">
        <DialogHeader className="p-4 border-b shrink-0">
          <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
          <DialogTitle className="text-center text-lg">申请售后</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Order Brief */}
          <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-4">
            <img src={order.meals[0].meal.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold truncate">{order.merchant.name}</p>
              <p className="text-xs text-muted truncate">{order.meals[0].meal.name}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-ink">¥{order.totalAmount}</p>
              <p className="text-[10px] text-muted">实付金额</p>
            </div>
          </div>

          {/* Reason Selection */}
          <div className="space-y-4">
            <p className="text-sm font-bold text-ink">申请原因</p>
            <div className="grid grid-cols-1 gap-2">
              {reasons.map((r) => (
                <button
                  key={r}
                  onClick={() => setReason(r)}
                  className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                    reason === r ? 'border-brand bg-brand/5' : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <span className={`text-sm ${reason === r ? 'font-bold text-brand' : 'text-ink'}`}>{r}</span>
                  {reason === r && <div className="w-4 h-4 bg-brand rounded-full flex items-center justify-center text-white"><ChevronRight size={12} /></div>}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <p className="text-sm font-bold text-ink">问题描述</p>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="请详细描述您遇到的问题，上传相关凭证图片有助于快速处理"
              className="w-full h-32 bg-gray-50 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 resize-none"
            />
          </div>

          {/* Contact Support */}
          <div className="pt-4 border-t space-y-4">
            <p className="text-sm font-bold text-ink">其他联系方式</p>
            <div className="flex gap-4">
              <button className="flex-1 flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <MessageSquare size={20} className="text-brand" />
                <span className="text-xs font-medium">在线客服</span>
              </button>
              <button className="flex-1 flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <Phone size={20} className="text-brand" />
                <span className="text-xs font-medium">电话客服</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 border-t shrink-0">
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-brand hover:bg-brand/90 text-white rounded-full h-12 font-bold"
          >
            {isSubmitting ? '提交中...' : '提交申请'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
