import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Sparkles } from 'lucide-react';

interface SplashProps {
  onComplete: () => void;
}

export const Splash: React.FC<SplashProps> = ({ onComplete }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      onAnimationComplete={() => {
        // We'll use a timeout instead to control the flow
      }}
      className="fixed inset-0 z-[100] bg-slate-950 flex items-center justify-center overflow-hidden"
    >
      {/* Background Particles/Glow */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1.5, opacity: 0.3 }}
        transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
        className="absolute w-[800px] h-[800px] bg-indigo-500/20 rounded-full blur-[120px]"
      />
      
      <div className="relative z-10 text-center">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 100, 
              damping: 15,
              delay: 0.5 
            }}
            className="w-24 h-24 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-indigo-500/40 mb-8"
          >
            <GraduationCap className="w-12 h-12" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1.2 }}
            className="space-y-4"
          >
            <h2 className="text-indigo-400 font-bold tracking-[0.3em] uppercase text-sm">
              Welcome to
            </h2>
            <h1 className="text-5xl sm:text-7xl font-black text-white tracking-tight">
              Silvercrete <span className="text-indigo-500">Institute</span>
            </h1>
            <div className="flex items-center justify-center gap-2 text-slate-500 font-medium mt-4">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Excellence in ICT Education</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 240 }}
          transition={{ delay: 3, duration: 3, ease: "easeInOut" }}
          onAnimationComplete={() => setTimeout(onComplete, 800)}
          className="h-1 bg-indigo-600 rounded-full mx-auto mt-12 shadow-[0_0_15px_rgba(79,70,229,0.5)]"
        />
      </div>

      {/* Cinematic Bars */}
      <motion.div
        initial={{ height: '10vh' }}
        animate={{ height: 0 }}
        transition={{ delay: 6, duration: 1.5 }}
        className="absolute top-0 left-0 right-0 bg-black z-20"
      />
      <motion.div
        initial={{ height: '10vh' }}
        animate={{ height: 0 }}
        transition={{ delay: 6, duration: 1.5 }}
        className="absolute bottom-0 left-0 right-0 bg-black z-20"
      />
    </motion.div>
  );
};
