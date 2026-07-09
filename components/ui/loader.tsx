"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 seconds loader

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 bg-dark-brown z-[9999] flex flex-col items-center justify-center text-white"
        >
          {/* Logo animation */}
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-24 h-24 rounded-full bg-terracotta flex items-center justify-center border border-white/10 shadow-2xl mb-4"
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <Image 
                  src="/julia-barbosa/logo-light.png"
                  alt="Logo Julia Barbosa"
                  width={50}
                  height={53}
                  className="w-[50px] h-[53px] object-contain"
                  priority
                />
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100px" }}
              transition={{ delay: 0.5, duration: 1.2, ease: "easeInOut" }}
              className="h-[1px] bg-terracotta"
            />
            
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="text-[9px] tracking-[0.4em] text-rose-dust/60 font-mono uppercase mt-3"
            >
              Julia Barbosa
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
