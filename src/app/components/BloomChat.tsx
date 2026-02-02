import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface BloomChatProps {
  message: string | React.ReactNode;
  delay?: number;
}

export const BloomChat = ({ message, delay = 0 }: BloomChatProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="flex gap-4 items-start mb-8"
    >
      <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shrink-0 shadow-lg shadow-blue-200">
        <Sparkles className="text-white w-6 h-6" />
      </div>
      <div className="bg-white p-5 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm relative">
        <div className="absolute top-0 left-[-8px] w-0 h-0 border-t-[8px] border-t-white border-l-[8px] border-l-transparent"></div>
        <p className="text-slate-700 leading-relaxed font-medium">
          {message}
        </p>
      </div>
    </motion.div>
  );
};
