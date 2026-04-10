import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[1000] bg-brand flex flex-col items-center justify-center text-white"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.2 
        }}
        className="relative"
      >
        <div className="w-24 h-24 bg-white/20 rounded-3xl backdrop-blur-md flex items-center justify-center shadow-2xl">
          <ShieldCheck className="w-14 h-14 text-white" />
        </div>
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ 
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut"
          }}
          className="absolute -inset-4 bg-white/10 rounded-full blur-2xl -z-10"
        />
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 text-center"
      >
        <h1 className="text-3xl font-display font-bold tracking-widest mb-2">尾餐侠</h1>
        <p className="text-white/70 text-sm tracking-[0.2em] font-medium">MEAL KNIGHT</p>
      </motion.div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 120 }}
        transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
        className="absolute bottom-20 h-1 bg-white/30 rounded-full overflow-hidden"
      >
        <motion.div
          animate={{ x: [-120, 120] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="w-full h-full bg-white"
        />
      </motion.div>
      
      <p className="absolute bottom-10 text-white/40 text-[10px] font-medium tracking-tighter">
        让每一份美食都不被辜负
      </p>
    </motion.div>
  );
};
