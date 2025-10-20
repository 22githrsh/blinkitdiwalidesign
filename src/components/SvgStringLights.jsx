import React, { useRef, useEffect, useState } from 'react';
import { NUM_BULBS_PER_ROW } from './ThemeData';

const SvgStringLights = () => {
  const createLightPath = (pathRef, setLightPositions) => {
    const path = pathRef.current;
    if (!path) return;

    const pathLength = path.getTotalLength();
    const spacing = pathLength / NUM_BULBS_PER_ROW;
    const points = [];

    for (let i = 0; i < NUM_BULBS_PER_ROW; i++) {
      const point = path.getPointAtLength(i * spacing);
      points.push({ x: point.x, y: point.y, index: i });
    }

    setLightPositions(points);
  };

  // States for lights
  const [lightsLeft, setLightsLeft] = useState([]);
  const [lightsCenter, setLightsCenter] = useState([]);
  const [lightsRight, setLightsRight] = useState([]);

  // Refs
  const leftPathRef = useRef(null);
  const centerPathRef = useRef(null);
  const rightPathRef = useRef(null);

  useEffect(() => {
    createLightPath(leftPathRef, setLightsLeft);
    createLightPath(centerPathRef, setLightsCenter);
    createLightPath(rightPathRef, setLightsRight);
  }, []);

  const cssStyles = `
    @keyframes svg-blink {
      0%, 100% {
        opacity: 1;
        filter: drop-shadow(0 0 3px rgba(255, 200, 100, 0.9))
                drop-shadow(0 0 6px rgba(255, 180, 50, 0.7));
      }
      50% {
        opacity: 0.2;
        filter: drop-shadow(0 0 2px rgba(255, 180, 60, 0.5));
      }
    }

    .light-bulb {
      fill: #FFD580;
      animation: svg-blink 1.5s ease-in-out infinite;
    }
  `;

  const renderBulbs = (positions) =>
    positions.map((pos) => {
      const delay = `${(pos.index * 150) % 2500}ms`;
      const duration = `${2 + (pos.index % 4) * 0.3}s`;
      return (
        <circle
          key={pos.index}
          cx={pos.x}
          cy={pos.y}
          r="1"
          className="light-bulb"
          style={{ animationDelay: delay, animationDuration: duration }}
        />
      );
    });

  // 🔥 diya background grid
  const diyaArray = Array.from({ length: 30 }); // adjust number for density

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-20 overflow-hidden">
      <style>{cssStyles}</style>

      {/* Decorative lanterns at top */}
      <div className="flex justify-between items-center">
        <img
          src="https://png.pngtree.com/png-vector/20221002/ourmid/pngtree-happy-diwali-lantern-and-diya-decoration-festival-of-light-png-image_6255508.png"
          alt=""
          className="opacity-60 hover:opacity-100 transition duration-300"
        />
        <img
          src="https://png.pngtree.com/png-vector/20221002/ourmid/pngtree-happy-diwali-lantern-and-diya-decoration-festival-of-light-png-image_6255508.png"
          alt=""
          className="opacity-60 hover:opacity-100 transition duration-300"
        />
      </div>

      {/* 🔥 Faded background diyas grid */}
      <div
        className="absolute inset-0 grid grid-cols-6 gap-6 opacity-10 blur-[0.4px]"
        style={{ zIndex: 5 }}
      >
        {diyaArray.map((_, index) => (
          <img
            key={index}
            src="/images/download.png"
            alt="diya"
            className="w-[6vw] fill-white h-auto mx-auto transition-opacity duration-1000 hover:opacity-70"
            style={{
              transform: `rotate(${Math.random() * 20 - 10}deg) scale(${
                0.8 + Math.random() * 0.4
              })`,
            }}
          />
        ))}
      </div>

      {/* Left semicircle */}
      <svg
        className="absolute top-[-30%] left-0 w-[33%] rotate-180 h-[50%]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          ref={leftPathRef}
          d="M 0 40 Q 50 0, 100 40"
          stroke="orange"
          strokeWidth="0.3"
          fill="none"
        />
        {renderBulbs(lightsLeft)}
      </svg>

      {/* Center semicircle */}
      <svg
        className="absolute top-[-30%] left-[33%] w-[34%] h-[50%] rotate-180"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          ref={centerPathRef}
          d="M 0 40 Q 50 0, 100 40"
          stroke="orange"
          strokeWidth="0.3"
          fill="none"
        />
        {renderBulbs(lightsCenter)}
      </svg>

      {/* Right semicircle */}
      <svg
        className="absolute top-[-30%] right-0 w-[33%] h-[50%] rotate-180"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          ref={rightPathRef}
          d="M 0 40 Q 50 0, 100 40"
          stroke="orange"
          strokeWidth="0.3"
          fill="none"
        />
        {renderBulbs(lightsRight)}
      </svg>
    </div>
  );
};

export default SvgStringLights;
