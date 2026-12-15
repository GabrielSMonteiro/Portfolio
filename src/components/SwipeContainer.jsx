import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PersonalScreen from "./PersonalScreen";
import ProfessionalScreen from "./ProfessionalScreen";
import Hero from "./Hero";
import Navbar from "./Navbar";
import { StarsCanvas } from "./canvas";

const SwipeContainer = () => {
  // 0 = Home, -1 = Personal (Left), 1 = Professional (Right)
  const [screenIndex, setScreenIndex] = useState(0);

  const handleDragEnd = (event, info) => {
    const swipeThreshold = 50; // Minimum drag distance to trigger a swipe
    if (info.offset.x > swipeThreshold) {
      // Swiped right (going towards Personal/Left)
      setScreenIndex((prev) => Math.max(prev - 1, -1));
    } else if (info.offset.x < -swipeThreshold) {
      // Swiped left (going towards Professional/Right)
      setScreenIndex((prev) => Math.min(prev + 1, 1));
    }
  };

  const renderScreen = () => {
    switch (screenIndex) {
      case -1:
        return (
          <motion.div
            key="personal"
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ type: "tween", duration: 0.5 }}
            className="absolute inset-0 z-10 w-full h-full"
          >
            <PersonalScreen />
          </motion.div>
        );
      case 0:
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "tween", duration: 0.5 }}
            className="absolute inset-0 z-10 w-full h-full pointer-events-none"
          >
            <div className="w-full pointer-events-auto">
              <Hero />
            </div>
          </motion.div>
        );
      case 1:
        return (
          <motion.div
            key="professional"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.5 }}
            className="absolute inset-0 z-10 w-full h-full"
          >
            <ProfessionalScreen />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-primary">
      <Navbar />

      <motion.div
        className="absolute inset-0 z-20 w-full h-full"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        style={{ touchAction: "none" }}
      >
        <AnimatePresence mode="wait">
          {renderScreen()}
        </AnimatePresence>
      </motion.div>

      {/* Global Background (Stars) - Always active for Home, maybe hidden for others if desired, 
          but keeping it adds depth. */}
      {screenIndex === 0 && (
        <div className="absolute inset-0 z-0 pointer-events-none scene-wrapper">
          <StarsCanvas />
        </div>
      )}

      {/* Navigation Indicators */}
      <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center gap-4 pointer-events-none">
        <div className={`w-3 h-3 rounded-full transition-colors ${screenIndex === -1 ? 'bg-[#915EFF]' : 'bg-white/30'}`} />
        <div className={`w-3 h-3 rounded-full transition-colors ${screenIndex === 0 ? 'bg-white' : 'bg-white/30'}`} />
        <div className={`w-3 h-3 rounded-full transition-colors ${screenIndex === 1 ? 'bg-[#915EFF]' : 'bg-white/30'}`} />
      </div>
      <div className="absolute bottom-4 w-full text-center z-30 pointer-events-none text-white/50 text-sm">
        Arraste para os lados para navegar
      </div>
    </div>
  );
};

export default SwipeContainer;
