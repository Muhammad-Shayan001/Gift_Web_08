import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

export const Cake = () => {
  const [wished, setWished] = useState(false);

  const handleWish = () => {
    setWished(true);
    
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <section className="py-20 px-4 flex flex-col items-center justify-center min-h-screen relative overflow-hidden">
      <div className="z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12 neon-glow-yellow text-neon-yellow">
          Time to Celebrate! 🎂
        </h2>

        <div className="relative mb-12">
          {/* Cake Illustration */}
          <div className="relative w-64 h-64 mx-auto">
            {/* Candles */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 flex gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="relative">
                  <div className="w-3 h-12 bg-neon-pink rounded-t-lg" />
                  {!wished && (
                    <motion.div 
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.8, 1, 0.8],
                        y: [0, -2, 0]
                      }}
                      transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                      className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-6 bg-orange-400 rounded-full blur-[2px] shadow-[0_0_10px_#fb923c]"
                    />
                  )}
                </div>
              ))}
            </div>
            {/* Cake Layers */}
            <div className="absolute bottom-0 w-full h-32 bg-neon-purple rounded-t-3xl shadow-lg border-b-8 border-purple-900" />
            <div className="absolute bottom-12 w-full h-24 bg-neon-blue rounded-t-3xl shadow-md border-b-8 border-blue-900 scale-90" />
            <div className="absolute bottom-24 w-full h-16 bg-neon-pink rounded-t-3xl shadow-sm border-b-8 border-pink-900 scale-75" />
          </div>
        </div>

        {!wished ? (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleWish}
            className="px-8 py-4 bg-neon-pink text-white font-bold text-xl rounded-full shadow-[0_0_20px_rgba(255,0,225,0.5)] hover:shadow-[0_0_40px_rgba(255,0,225,0.8)] transition-all"
          >
            Make a Wish 🎉
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <h3 className="text-5xl font-playful text-white neon-glow-pink">
              Wish Granted! ✨
            </h3>
            <p className="text-2xl text-white/80 max-w-lg mx-auto">
              Thanks for being the best friend ever! ❤️ <br />
              Here's to many more years of chaos and joy together.
            </p>
          </motion.div>
        )}
      </div>

      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-purple/20 rounded-full blur-[120px] -z-10" />
    </section>
  );
};
