import React, { useState, useEffect } from 'react';
import Button from '../ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface MousePosition {
  x: number;
  y: number;
}

function FloatingElements() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Floating panels */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={`panel-${i}`}
          className="absolute bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10"
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{
            opacity: [0.5, 0.8, 0.5],
            scale: [1, 1.05, 1],
            y: [0, -20, 0],
            rotate: [0, 2, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
            delay: i * 2,
            ease: "easeInOut",
          }}
          style={{
            width: 200 + i * 50,
            height: 120 + i * 30,
            left: `${20 + i * 25}%`,
            top: `${30 + i * 15}%`,
          }}
        />
      ))}

      {/* Floating cubes */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={`cube-${i}`}
          className="absolute w-8 h-8 bg-accent/20 rounded-lg backdrop-blur-sm border border-accent/30"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
            delay: i * 1.5,
            ease: "easeInOut",
          }}
          style={{
            left: `${10 + i * 20}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
        />
      ))}

      {/* Particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-accent/50 rounded-full"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            delay: i * 0.2,
            ease: "easeInOut",
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}

function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      requestAnimationFrame(() => {
        setMousePosition({
          x: (e.clientX / window.innerWidth),
          y: (e.clientY / window.innerHeight),
        });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1E3A8A] to-[#1E40AF]" />

      {/* Ambient lighting */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(96,165,250,0.2),transparent_70%)]" />
      </div>

      {/* Cursor follow effect */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            `radial-gradient(800px circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(96, 165, 250, 0.15), transparent 80%)`,
          ],
        }}
        transition={{ type: "tween", ease: "backOut", duration: 1 }}
      />

      {/* Glass texture overlay */}
      <div className="absolute inset-0 backdrop-blur-[100px] opacity-10" />
    </div>
  );
}

const TextRotator = ({ words }: { words: string[] }) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [words.length]);

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: "blur(5px)",
      scale: 0.9
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        delay: i * 0.05,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1]
      }
    }),
    exit: (i: number) => ({
      opacity: 0,
      y: -20,
      filter: "blur(5px)",
      scale: 0.9,
      transition: {
        delay: i * 0.02,
        duration: 0.3,
        ease: "easeInOut"
      }
    })
  };

  return (
    <span className="relative inline-block min-w-[200px] sm:min-w-[250px] min-h-[1.5em] font-heading">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          className="absolute inset-0 flex items-center justify-center w-full"
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {words[currentIndex].split('').map((letter, i) => (
            <motion.span
              key={`${currentIndex}-${i}`}
              custom={i}
              variants={letterVariants}
              style={{
                color: '#60A5FA',
                display: 'inline-block',
                textShadow: '0 0 20px rgba(96, 165, 250, 0.3)',
                fontWeight: 'inherit'
              }}
              className={letter === ' ' ? 'ml-2' : ''}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
      <span className="opacity-0">{words[0]}</span>
    </span>
  );
};

const Hero: React.FC = () => {
  const { t } = useTranslation();
  const rotatingWords = t('hero.rotatingWords', { returnObjects: true }) as string[];

  return (
    <section className="relative min-h-[75vh] bg-[#1E3A8A] pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden" itemScope itemType="https://schema.org/Organization">
      <InteractiveBackground />
      <FloatingElements />
      
      <div className="container relative px-4 md:px-6">
        <motion.div 
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6 text-white px-4">
            <span className="sr-only">Freitag Solution - </span>
            {t('hero.title')}<br className="hidden sm:block" />
            <TextRotator words={rotatingWords} />
          </h1>
          
          <p className="text-lg sm:text-xl text-[#D1D5DB] max-w-2xl mb-8 px-4">
            {t('hero.subtitle')}
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              to="/termin" 
              variant="primary" 
              className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 bg-[#3B82F6] hover:bg-[#60A5FA] transition-colors duration-300"
            >
              {t('hero.cta')}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;