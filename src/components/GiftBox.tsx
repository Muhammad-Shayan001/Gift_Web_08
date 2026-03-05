import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Heart, Sparkles } from 'lucide-react';

export const GiftBox = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-20 px-4 flex flex-col items-center justify-center bg-slate-900/50">
      <h2 className="text-4xl font-display font-bold mb-12 text-center neon-glow-blue">
        A Little Something For You... 🎁
      </h2>

      <div className="relative cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              whileHover={{ rotate: [0, -5, 5, -5, 5, 0] }}
              className="relative"
            >
              <div className="w-48 h-48 bg-neon-pink rounded-2xl shadow-[0_0_30px_rgba(255,0,225,0.4)] flex items-center justify-center border-4 border-white/20">
                <div className="absolute w-full h-8 bg-neon-yellow" />
                <div className="absolute w-8 h-full bg-neon-yellow" />
                <Gift className="w-20 h-20 text-white z-10" />
              </div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <div className="w-16 h-16 bg-neon-yellow rounded-full blur-xl opacity-50 animate-pulse" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ scale: 0.5, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="glass p-8 rounded-3xl max-w-md text-center relative overflow-hidden"
            >
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                className="absolute -top-20 -right-20 w-40 h-40 bg-neon-blue/20 rounded-full blur-3xl"
              />
              
              <Heart className="w-12 h-12 text-neon-pink mx-auto mb-4 animate-bounce" />
              <h3 className="text-3xl font-playful text-neon-yellow mb-4">Happy Birthday!</h3>
              <p className="text-lg leading-relaxed text-white/90">
                To my partner in crime, my therapist, and my favorite human. 
                Thank you for always being there, for the endless laughs, 
                and for making every moment an adventure. 
                May your year be as bright and beautiful as you are! 💖
              </p>
              <div className="mt-6 flex justify-center gap-2">
                <Sparkles className="text-neon-blue" />
                <Sparkles className="text-neon-pink" />
                <Sparkles className="text-neon-yellow" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {!isOpen && (
        <p className="mt-8 text-white/50 animate-pulse font-medium">Click to open your surprise!</p>
      )}
    </section>
  );
};
