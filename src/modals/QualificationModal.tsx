import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface QualificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  merchantName: string;
}

export const QualificationModal: React.FC<QualificationModalProps> = ({ isOpen, onClose, merchantName }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md h-[85vh] p-0 flex flex-col rounded-t-3xl border-none">
        <DialogHeader className="p-4 border-b shrink-0">
          <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
          <DialogTitle className="text-center text-lg">{merchantName} - 资质核验</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="license" className="flex-1 flex flex-col">
          <TabsList className="w-full justify-around bg-white border-b rounded-none h-12 shrink-0">
            <TabsTrigger value="license" className="data-[state=active]:text-trust data-[state=active]:border-b-2 data-[state=active]:border-trust rounded-none">营业执照</TabsTrigger>
            <TabsTrigger value="food" className="data-[state=active]:text-trust data-[state=active]:border-b-2 data-[state=active]:border-trust rounded-none">经营许可</TabsTrigger>
            <TabsTrigger value="env" className="data-[state=active]:text-trust data-[state=active]:border-b-2 data-[state=active]:border-trust rounded-none">环境实拍</TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-y-auto p-4">
            <TabsContent value="license" className="mt-0 space-y-4">
              <div className="relative aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden shadow-inner">
                <img
                  src="https://picsum.photos/seed/license/600/800"
                  alt="License"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 rotate-[-30deg]">
                  <span className="text-4xl font-bold text-black whitespace-nowrap">尾餐侠核验专用</span>
                </div>
              </div>
              <div className="bg-safety/10 p-3 rounded-lg flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-safety" />
                <span className="text-sm text-safety font-medium">已通过尾餐侠人工实地核验</span>
              </div>
              <div className="text-xs text-subtle">资质更新于：2026-03-15</div>
            </TabsContent>

            <TabsContent value="food" className="mt-0">
              <div className="aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden">
                <img
                  src="https://picsum.photos/seed/food/600/800"
                  alt="Food License"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </TabsContent>

            <TabsContent value="env" className="mt-0 grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://picsum.photos/seed/env${i}/400/400`}
                  alt="Environment"
                  className="aspect-square rounded-lg object-cover"
                  referrerPolicy="no-referrer"
                />
              ))}
            </TabsContent>
          </div>
        </Tabs>

        <div className="p-4 bg-trust/5 border-t shrink-0">
          <div className="flex items-center gap-2 text-trust text-xs">
            <ShieldCheck className="w-4 h-4" />
            <span>尾餐侠对所有入驻商家进行实地勘察与资质人工复核，确保信息真实有效</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
