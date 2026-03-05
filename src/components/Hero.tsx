import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "To the friend who makes life brighter every day...";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '110vh', x: Math.random() * 100 + 'vw', opacity: 0 }}
            animate={{ 
              y: '-10vh', 
              opacity: [0, 1, 1, 0],
              rotate: Math.random() * 360
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              delay: Math.random() * 5 
            }}
            className="absolute text-4xl pointer-events-none"
          >
            {['🎈', '✨', '⭐', '🎉', '💖'][Math.floor(Math.random() * 5)]}
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="z-10 text-center"
      >
        <div className="mb-8 relative inline-block">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-neon-pink p-2 glass overflow-hidden mx-auto"
          >
            <img 
              src="https://picsum.photos/seed/friends/400/400" 
              alt="Friends" 
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div 
            className="absolute -top-4 -right-4 text-6xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            👑
          </motion.div>
        </div>

        <h1 className="text-6xl md:text-8xl font-display font-bold mb-4 neon-glow-blue text-neon-blue">
          Happy Birthday, <br />
          <span className="text-neon-pink neon-glow-pink font-playful">Bestie! 🎉</span>
        </h1>
        
        <p className="text-xl md:text-2xl font-medium text-white/80 h-8">
          {text}<span className="animate-pulse">|</span>
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};
