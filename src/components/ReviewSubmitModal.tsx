import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Camera, ShieldCheck } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { StarRating } from './StarRating';
import { toast } from 'sonner';

interface ReviewSubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  merchantName: string;
  mealName?: string;
}

export const ReviewSubmitModal: React.FC<ReviewSubmitModalProps> = ({
  isOpen,
  onClose,
  merchantName,
  mealName,
}) => {
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    if (rating === 0) {
      toast.error('请先为商家打分');
      return;
    }
    if (content.length < 5) {
      toast.error('评价内容不能少于5个字');
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('评价发布成功，获得20积分！');
      onClose();
      // Reset
      setRating(0);
      setContent('');
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md h-[80vh] p-0 flex flex-col rounded-t-3xl border-none">
        <DialogHeader className="p-4 border-b shrink-0">
          <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
          <DialogTitle className="text-center text-lg">发表评价</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Merchant Info */}
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-6 h-6 text-brand" />
            </div>
            <div>
              <h3 className="font-bold text-ink">{merchantName}</h3>
              {mealName && <p className="text-xs text-muted mt-0.5">{mealName}</p>}
            </div>
          </div>

          {/* Rating */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-sm font-bold text-ink">整体评价</p>
            <StarRating
              rating={rating}
              onRatingChange={setRating}
              interactive
              size={40}
            />
            <p className="text-xs text-brand font-medium h-4">
              {rating === 1 && '非常差'}
              {rating === 2 && '差'}
              {rating === 3 && '一般'}
              {rating === 4 && '满意'}
              {rating === 5 && '非常满意'}
            </p>
          </div>

          {/* Content */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <p className="text-sm font-bold text-ink">评价内容</p>
              <span className="text-[10px] text-muted">{content.length}/500</span>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="说说你的用餐体验，有助于其他用户选择"
              className="w-full h-32 bg-gray-50 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 resize-none"
              maxLength={500}
            />
          </div>

          {/* Image Upload Placeholder */}
          <div className="space-y-3">
            <p className="text-sm font-bold text-ink">添加图片（选填）</p>
            <div className="grid grid-cols-4 gap-2">
              <button className="aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-1 text-muted hover:bg-gray-100 transition-colors">
                <Camera size={20} />
                <span className="text-[10px]">添加图片</span>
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
            {isSubmitting ? '发布中...' : '发布评价'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
