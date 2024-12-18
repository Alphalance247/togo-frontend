import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SlideFade = ({ children, delay = 0, direction = 'right' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setIsVisible(true), delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [isInView, delay]);

  // Set the initial x position based on the direction prop
  const initialX = direction === 'left' ? '-100%' : direction === 'right' ? '100%' : '0%';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, filter: 'blur(10px)', y: 20, x: initialX }}
      animate={isVisible ? { opacity: 1, filter: 'blur(0px)', y: 0, x: 0 } : {}}
      transition={{ duration: 0.5, delay: delay }}
    >
      {children}
    </motion.div>
  );
};

export default SlideFade;
