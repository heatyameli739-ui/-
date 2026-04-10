import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageSquare, Send, Heart, Bug, Lightbulb } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [type, setType] = useState<'suggestion' | 'bug' | 'complaint'>('suggestion');
  const [content, setContent] = useState('');
  const [contact, setContact] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    if (content.length < 10) {
      toast.error('请提供更详细的反馈内容（不少于10个字）');
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('感谢您的反馈！我们将不断优化体验');
      onClose();
      // Reset
      setContent('');
      setContact('');
      setType('suggestion');
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md h-[80vh] p-0 flex flex-col rounded-t-3xl border-none">
        <DialogHeader className="p-4 border-b shrink-0">
          <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
          <DialogTitle className="text-center text-lg">意见反馈</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto text-brand">
              <MessageSquare size={32} />
            </div>
            <h3 className="text-xl font-bold text-ink">您的声音对我们很重要</h3>
            <p className="text-xs text-muted">无论是功能建议还是遇到的问题，欢迎随时告诉我们</p>
          </div>

          {/* Type Selection */}
          <div className="space-y-4">
            <p className="text-sm font-bold text-ink">反馈类型</p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'suggestion', label: '功能建议', icon: Lightbulb, color: 'text-yellow-500' },
                { id: 'bug', label: '程序错误', icon: Bug, color: 'text-red-500' },
                { id: 'complaint', label: '投诉建议', icon: Heart, color: 'text-brand' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setType(t.id as any)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                    type === t.id ? 'border-brand bg-brand/5' : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <t.icon size={20} className={t.color} />
                  <span className={`text-[10px] font-bold ${type === t.id ? 'text-brand' : 'text-muted'}`}>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-3">
            <p className="text-sm font-bold text-ink">反馈内容</p>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="请详细描述您的想法或遇到的问题..."
              className="w-full h-32 bg-gray-50 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 resize-none"
            />
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <p className="text-sm font-bold text-ink">联系方式（选填）</p>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="手机号或邮箱，方便我们联系您"
              className="w-full h-12 bg-gray-50 rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>
        </div>

        <div className="p-4 border-t shrink-0">
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-brand hover:bg-brand/90 text-white rounded-full h-12 font-bold flex items-center justify-center gap-2"
          >
            {isSubmitting ? '提交中...' : (
              <>
                <Send size={18} />
                提交反馈
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
