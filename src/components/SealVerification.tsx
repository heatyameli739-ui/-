import React from 'react';
import { ShieldCheck, Eye, QrCode, Smartphone, ClipboardCheck, ChevronRight, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { QRCodeSVG } from 'qrcode.react';

interface SealVerificationProps {
  orderId: string;
}

export const SealVerification: React.FC<SealVerificationProps> = ({ orderId }) => {
  const handleFeedback = () => {
    toast.info('反馈已收到，客服将尽快联系您。', {
      description: `订单号: ${orderId}`,
    });
  };

  return (
    <div className="mx-4 mt-6 bg-gradient-to-br from-[#E3F2FD] to-white rounded-2xl border border-trust border-l-4 p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="w-6 h-6 text-trust" />
        <h3 className="text-base font-bold text-trust">尾餐侠食品安全保障</h3>
        <span className="bg-trust/10 text-trust text-[10px] px-1.5 py-0.5 rounded ml-auto">人工审核</span>
      </div>

      <div className="relative aspect-video rounded-xl overflow-hidden shadow-inner mb-2 bg-gradient-to-br from-brand/5 to-trust/5 flex items-center justify-center border-2 border-dashed border-trust/20">
        <div className="bg-white p-3 rounded-2xl shadow-sm">
          <QRCodeSVG 
            value={`seal-verify:${orderId}`}
            size={120}
            level="M"
            fgColor="#004D40"
          />
        </div>
        <div className="absolute top-2 left-2 bg-brand text-white text-[10px] px-2 py-0.5 rounded">一次性封签</div>
        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded">撕毁无效</div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
           <QrCode className="text-trust/40 w-12 h-12" />
        </div>
      </div>
      <p className="text-[10px] text-muted mb-4 text-center">尾餐侠专属封签示例，橙蓝渐变底色，含防伪二维码</p>

      <h4 className="text-sm font-bold text-ink mb-3">取餐时请按以下步骤检查：</h4>
      <div className="space-y-2">
        {[
          { icon: Eye, text: '查看封签完整性：检查封签是否完好贴合袋口，无破损、无二次粘贴痕迹' },
          { icon: QrCode, text: '核对封签标识：确认封签印有"尾餐侠"Logo及专属二维码，非普通透明胶带' },
          { icon: Smartphone, text: '验证封签真伪：扫描二维码应显示与当前订单匹配的信息' },
          { icon: ClipboardCheck, text: '清点餐品内容：核对餐品与订单清单一致，包装无渗漏' },
        ].map((step, i) => (
          <div key={i} className="flex gap-3 bg-safety/5 p-3 rounded-lg">
            <step.icon className="w-5 h-5 text-safety shrink-0" />
            <p className="text-xs text-ink leading-relaxed">{step.text}</p>
          </div>
        ))}
      </div>

      <button 
        onClick={handleFeedback}
        className="w-full mt-4 flex items-center justify-center gap-1 text-brand text-sm font-medium underline"
      >
        <AlertTriangle className="w-4 h-4" />
        封签破损、被打开过或缺失？立即反馈
        <ChevronRight className="w-4 h-4" />
      </button>

      <div className="mt-4 bg-trust/5 p-2 rounded-lg text-center">
        <p className="text-[10px] text-trust">如封签破损或被打开，请立即拒收并申请全额退款，尾餐侠先行赔付。</p>
      </div>
    </div>
  );
};
