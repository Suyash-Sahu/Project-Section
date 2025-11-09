import React, { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";

export function ThreeDCardRing({
  cards = [],
  width = 280, // Keep original desktop width
  height = 350, // Keep original desktop height
  mobileWidth = 160, // Mobile-specific width
  mobileHeight = 200, // Mobile-specific height
  perspective = 800,
  cardDistance = 200,
  initialRotation = 180,
  animationDuration = 1.5,
  staggerDelay = 0.1,
  hoverOpacity = 0.5,
  containerClassName = "",
  containerHeight = "h-[65vh] sm:h-[70vh] md:h-[60vh]",
  ringClassName = "",
  cardClassName = "",
  backgroundColor = "#1a1a2e",
  draggable = true,
  mobileBreakpoint = 768,
  mobileScaleFactor = 0.9,
  mobileCardDistance = 120, // Mobile-specific card distance
  inertiaPower = 0.8,
  inertiaTimeConstant = 300,
  inertiaVelocityMultiplier = 20,
}) {
  const containerRef = useRef(null);
  const ringRef = useRef(null);

  const rotationY = useMotionValue(initialRotation);
  const startX = useRef(0);
  const currentRotationY = useRef(initialRotation);
  const isDragging = useRef(false);
  const velocity = useRef(0);

  const [currentScale, setCurrentScale] = useState(1);
  const [showCards, setShowCards] = useState(false);
  const [currentCardDistance, setCurrentCardDistance] = useState(cardDistance);
  const [currentWidth, setCurrentWidth] = useState(width);
  const [currentHeight, setCurrentHeight] = useState(height);

  const angle = useMemo(() => cards.length > 0 ? 360 / cards.length : 0, [cards.length]);

  useEffect(() => {
    const unsubscribe = rotationY.on("change", (latestRotation) => {
      currentRotationY.current = latestRotation;
    });
    return () => unsubscribe();
  }, [rotationY]);

  useEffect(() => {
    const handleResize = () => {
      const viewportWidth = window.innerWidth;
      const isMobile = viewportWidth <= mobileBreakpoint;
      const newScale = isMobile ? mobileScaleFactor : 1;
      const newCardDistance = isMobile ? mobileCardDistance : cardDistance;
      const newWidth = isMobile ? mobileWidth : width;
      const newHeight = isMobile ? mobileHeight : height;
      
      setCurrentScale(newScale);
      setCurrentCardDistance(newCardDistance);
      setCurrentWidth(newWidth);
      setCurrentHeight(newHeight);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [mobileBreakpoint, mobileScaleFactor, cardDistance, mobileCardDistance, width, height, mobileWidth, mobileHeight]);

  useEffect(() => {
    setShowCards(true);
  }, []);

  const handleDragStart = (event) => {
    if (!draggable) return;
    isDragging.current = true;
    const clientX = event.type.includes("touch") ? event.touches[0].clientX : event.clientX;
    startX.current = clientX;
    rotationY.stop();
    velocity.current = 0;
    
    if (ringRef.current) {
      ringRef.current.style.cursor = "grabbing";
    }
    
    document.addEventListener("mousemove", handleDrag);
    document.addEventListener("mouseup", handleDragEnd);
    document.addEventListener("touchmove", handleDrag);
    document.addEventListener("touchend", handleDragEnd);
  };

  const handleDrag = (event) => {
    if (!draggable || !isDragging.current) return;

    const clientX = event.type.includes("touch") ? event.touches[0].clientX : event.clientX;
    const deltaX = clientX - startX.current;
    velocity.current = -deltaX * 0.5;
    rotationY.set(currentRotationY.current + velocity.current);
    startX.current = clientX;
  };

  const handleDragEnd = () => {
    if (!draggable || !isDragging.current) return;
    
    isDragging.current = false;
    
    if (ringRef.current) {
      ringRef.current.style.cursor = "grab";
      currentRotationY.current = rotationY.get();
    }

    document.removeEventListener("mousemove", handleDrag);
    document.removeEventListener("mouseup", handleDragEnd);
    document.removeEventListener("touchmove", handleDrag);
    document.removeEventListener("touchend", handleDragEnd);

    const initial = rotationY.get();
    const velocityBoost = velocity.current * inertiaVelocityMultiplier;
    const target = initial + velocityBoost;

    animate(initial, target, {
      type: "inertia",
      velocity: velocityBoost,
      power: inertiaPower,
      timeConstant: inertiaTimeConstant,
      restDelta: 0.5,
      modifyTarget: (target) => Math.round(target / angle) * angle,
      onUpdate: (latest) => {
        rotationY.set(latest);
      },
    });

    velocity.current = 0;
  };

  const cardVariants = {
    hidden: { y: 200, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <div
      ref={containerRef}
      className={`w-full ${containerHeight} flex items-center justify-center overflow-hidden select-none relative ${containerClassName}`}
      style={{
        backgroundColor,
        transform: `scale(${currentScale})`,
        transformOrigin: "center center",
      }}
      onMouseDown={draggable ? handleDragStart : undefined}
      onTouchStart={draggable ? handleDragStart : undefined}
    >
      <div
        style={{
          perspective: `${perspective}px`,
          width: `${currentWidth}px`,
          height: `${currentHeight}px`,
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <motion.div
          ref={ringRef}
          className={`w-full h-full absolute ${ringClassName}`}
          style={{
            transformStyle: "preserve-3d",
            rotateY: rotationY,
            cursor: draggable ? "grab" : "default",
          }}
        >
          <AnimatePresence>
            {showCards && cards.map((card, index) => (
              <motion.div
                key={index}
                className={`w-full h-full absolute overflow-hidden ${cardClassName}`}
                style={{
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  rotateY: index * -angle,
                  z: -currentCardDistance * currentScale,
                  transformOrigin: `50% 50% ${currentCardDistance * currentScale}px`,
                  borderRadius: "16px",
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)",
                  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                }}
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={cardVariants}
                transition={{
                  delay: index * staggerDelay,
                  duration: animationDuration,
                  ease: "easeOut",
                }}
                whileHover={{ 
                  opacity: 1, 
                  scale: 1.05, 
                  z: -currentCardDistance * currentScale - 50,
                  transition: { duration: 0.2, ease: "easeOut" } 
                }}
                onHoverStart={() => {
                  if (isDragging.current || !ringRef.current) return;
                  Array.from(ringRef.current.children).forEach((cardEl, i) => {
                    if (i !== index) {
                      cardEl.style.opacity = `${hoverOpacity}`;
                      cardEl.style.filter = "blur(2px)";
                    }
                  });
                }}
                onHoverEnd={() => {
                  if (isDragging.current || !ringRef.current) return;
                  Array.from(ringRef.current.children).forEach((cardEl) => {
                    cardEl.style.opacity = `1`;
                    cardEl.style.filter = "blur(0px)";
                  });
                }}
              >
                {/* Card reflection/gloss overlay */}
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, transparent 50%, rgba(255, 255, 255, 0.05) 100%)",
                    mixBlendMode: "overlay",
                  }}
                />
                
                {/* Card content */}
                <div className="w-full h-full relative" style={{ 
                  borderRadius: "16px",
                  overflow: "hidden"
                }}>
                  {card}
                </div>
                
                {/* Bottom reflection gradient */}
                <div 
                  className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
                  style={{
                    background: "linear-gradient(to top, rgba(0, 0, 0, 0.3) 0%, transparent 100%)",
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      
      {/* Floor reflection */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none"
        style={{
          background: "linear-gradient(to top, rgba(255, 255, 255, 0.02) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}

export default ThreeDCardRing;