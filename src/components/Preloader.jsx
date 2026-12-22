// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// const Preloader = () => {
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     // Wait for the water fill animation (1.5s) + a small pause (0.5s)
//     // before the shutter goes up smoothly.
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 2200);
    
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <AnimatePresence>
//       {isLoading && (
//         <motion.div
//           key="preloader"
//           initial={{ y: 0 }}
//           exit={{ y: "-100%" }}
//           transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
//           className="fixed inset-0 w-full h-screen bg-[#ff2a2a] z-[100000] flex items-center justify-center"
//         >
//           {/* Logo Container */}
//           <motion.div 
//             exit={{ opacity: 0, scale: 0.95, y: -20 }}
//             transition={{ duration: 0.4, ease: "easeOut" }}
//             className="relative text-5xl md:text-7xl font-black tracking-tighter"
//           >
//             {/* Background text (empty state) */}
//             <div className="text-red-900/30">
//               Vishal<span className="text-red-900/30">.</span>
//             </div>

//             {/* Foreground text (water fill state) */}
//             <motion.div 
//               className="absolute top-0 left-0 text-white overflow-hidden whitespace-nowrap"
//               initial={{ clipPath: 'inset(100% 0 0 0)' }}
//               animate={{ clipPath: 'inset(0% 0 0 0)' }}
//               transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
//             >
//               Vishal..<span className="text-black">.</span>
//             </motion.div>
//           </motion.div>

//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default Preloader;
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1900);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="portfolio-preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 0.9,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-[99999] flex min-h-screen items-center justify-center overflow-hidden bg-slate-950"
        >
          <div className="absolute h-72 w-72 rounded-full bg-cyan-500/20 blur-[100px]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.5 }}
            className="relative text-center"
          >
            <div className="relative mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl border border-cyan-400/20 bg-white/5">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 1.1,
                  ease: "easeInOut",
                  delay: 0.2,
                }}
                className="absolute inset-0 bg-gradient-to-t from-blue-600 to-cyan-400"
              />

              <span className="relative z-10 text-3xl font-black text-white">
                AB
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 text-3xl font-black tracking-tight text-white md:text-5xl"
            >
              Arunkumar
              <span className="text-cyan-400">.dev</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-3 text-xs font-bold uppercase tracking-[0.28em] text-slate-500"
            >
              Python Full Stack Developer
            </motion.p>

            <div className="mx-auto mt-7 h-1 w-52 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.3, delay: 0.2 }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;