import React, { useEffect, useRef, useState } from 'react';
import { FanProps } from '../types';
import { MAX_SPEED_MULTIPLIER, INERTIA_FACTOR } from '../constants';

export const Fan: React.FC<FanProps> = ({ isOn, speedLevel }) => {
  const [rotation, setRotation] = useState(0);
  
  // Refs for physics state
  const currentSpeedRef = useRef(0); 
  const animationFrameRef = useRef<number>(0);
  
  // Ref for latest props to avoid effect dependencies on simple values breaking the loop
  const configRef = useRef({ isOn, speedLevel });

  useEffect(() => {
    configRef.current = { isOn, speedLevel };
  }, [isOn, speedLevel]);

  // Animation Loop
  useEffect(() => {
      let frameId: number;
      const loop = () => {
          const { isOn, speedLevel } = configRef.current;
          
          // Target speed calculation based on ON/OFF and Speed Level
          const targetSpeed = isOn ? (speedLevel / 100) * MAX_SPEED_MULTIPLIER : 0;
          const diff = targetSpeed - currentSpeedRef.current;
          
          // Apply inertia
          currentSpeedRef.current += diff * INERTIA_FACTOR;
          
          // Clamp near zero to prevent micro-calculations when stopped
          if (!isOn && Math.abs(currentSpeedRef.current) < 0.01) {
              currentSpeedRef.current = 0;
          }

          // Apply rotation if moving
          if (currentSpeedRef.current !== 0) {
              setRotation(r => (r + currentSpeedRef.current) % 360);
          }
          
          frameId = requestAnimationFrame(loop);
      };
      
      frameId = requestAnimationFrame(loop);
      return () => cancelAnimationFrame(frameId);
  }, []);


  // Generate radial cage lines
  const generateCageLines = (count: number, radius: number, startOffset: number = 0) => {
    const lines = [];
    for (let i = 0; i < count; i++) {
      const angle = (i * 360) / count;
      lines.push(
        <line
          key={i}
          x1="0"
          y1={startOffset}
          x2="0"
          y2={radius}
          transform={`rotate(${angle})`}
          stroke="url(#cageGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      );
    }
    return lines;
  };

  return (
    <div className="relative w-full max-w-md aspect-[3/4] mx-auto flex items-center justify-center select-none">
      <svg viewBox="-200 -300 400 600" className="w-full h-full drop-shadow-2xl filter">
        <defs>
          {/* Metallic Gradients */}
          <linearGradient id="metalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="50%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
          
          <linearGradient id="bladeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
             <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.95" />
             <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.85" />
          </linearGradient>

          <radialGradient id="cageGradient">
            <stop offset="70%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </radialGradient>

           <filter id="blurMotion" x="-50%" y="-50%" width="200%" height="200%">
            {/* Dynamic blur based on speed */}
            <feGaussianBlur in="SourceGraphic" stdDeviation={Math.abs(currentSpeedRef.current) > 15 ? "1.5" : "0"} />
          </filter>
          
          <filter id="dropShadow" x="-50%" y="-50%" width="200%" height="200%">
             <feDropShadow dx="0" dy="5" stdDeviation="5" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* --- Stand & Base --- */}
        <g transform="translate(0, 180)">
           {/* Floor Shadow */}
           <ellipse cx="0" cy="110" rx="130" ry="35" fill="#000" opacity="0.3" filter="blur(10px)" />
           
           {/* Base Plate */}
           <path d="M-60,80 Q-100,80 -120,100 Q-100,120 -60,120 L60,120 Q100,120 120,100 Q100,80 60,80 Z" fill="url(#metalGradient)" filter="url(#dropShadow)" />
           <ellipse cx="0" cy="100" rx="60" ry="15" fill="#475569" opacity="0.2" />
           
           {/* Stand Pole */}
           <path d="M-15,80 L-12,-120 L12,-120 L15,80 Z" fill="url(#metalGradient)" />
           
           {/* Control Box Connector */}
           <rect x="-20" y="60" width="40" height="30" rx="5" fill="#334155" />
           {/* Buttons on stand (decorative) */}
           <circle cx="0" cy="75" r="4" fill="#22c55e" opacity={isOn ? 1 : 0.3} />
        </g>

        {/* --- Motor Housing (Behind Cage) --- */}
        <g transform="translate(0, -50)">
           <path d="M-45,-40 C-65,-20 -65,20 -45,60 L45,60 C65,20 65,-20 45,-40 Z" fill="#334155" />
           <circle cx="0" cy="0" r="55" fill="#1e293b" />
           {/* Ventilation slots */}
           <line x1="-30" y1="-20" x2="30" y2="-20" stroke="#475569" strokeWidth="2" />
           <line x1="-35" y1="0" x2="35" y2="0" stroke="#475569" strokeWidth="2" />
           <line x1="-30" y1="20" x2="30" y2="20" stroke="#475569" strokeWidth="2" />
        </g>

        {/* --- Back Cage --- */}
        <g transform="translate(0, -50)">
          <circle cx="0" cy="0" r="165" fill="none" stroke="#cbd5e1" strokeWidth="4" />
          <circle cx="0" cy="0" r="100" fill="none" stroke="#cbd5e1" strokeWidth="1" opacity="0.5" />
          <g opacity="0.3">
            {generateCageLines(12, 165, 30)}
          </g>
        </g>

        {/* --- Spinning Blades --- */}
        <g transform={`translate(0, -50) rotate(${rotation})`}>
          <g filter={Math.abs(currentSpeedRef.current) > 20 ? "url(#blurMotion)" : ""}>
            {/* Blade 1 */}
            <path 
              d="M0,0 Q20,-10 40,-20 T100,-80 Q140,-90 150,-50 T120,20 Q80,40 0,0" 
              fill="url(#bladeGradient)" 
              stroke="#94a3b8"
              strokeWidth="0.5"
            />
            {/* Blade 2 */}
            <path 
              d="M0,0 Q20,-10 40,-20 T100,-80 Q140,-90 150,-50 T120,20 Q80,40 0,0" 
              fill="url(#bladeGradient)" 
              stroke="#94a3b8"
              strokeWidth="0.5"
              transform="rotate(120)"
            />
            {/* Blade 3 */}
            <path 
              d="M0,0 Q20,-10 40,-20 T100,-80 Q140,-90 150,-50 T120,20 Q80,40 0,0" 
              fill="url(#bladeGradient)" 
              stroke="#94a3b8"
              strokeWidth="0.5"
              transform="rotate(240)"
            />
          </g>
          
          {/* Inner Motor Cap (Spins with blades) */}
          <circle cx="0" cy="0" r="18" fill="url(#metalGradient)" stroke="#475569" strokeWidth="1" />
          <circle cx="0" cy="0" r="5" fill="#334155" />
        </g>

        {/* --- Front Cage --- */}
        <g transform="translate(0, -50)">
           {/* Outer Rim */}
          <circle cx="0" cy="0" r="165" fill="none" stroke="#e2e8f0" strokeWidth="5" />
          <circle cx="0" cy="0" r="162" fill="none" stroke="#94a3b8" strokeWidth="1" />
          
          {/* Spokes */}
          <g opacity="0.6" stroke="#e2e8f0" strokeWidth="1.5">
             {generateCageLines(36, 165, 35)}
          </g>
          
          {/* Concentric Wire Rings */}
          <circle cx="0" cy="0" r="130" fill="none" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.5" />
          <circle cx="0" cy="0" r="90" fill="none" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.5" />
          <circle cx="0" cy="0" r="50" fill="none" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.5" />

          {/* Center Logo Plate */}
          <circle cx="0" cy="0" r="35" fill="url(#metalGradient)" stroke="#cbd5e1" strokeWidth="2" filter="url(#dropShadow)" />
          <circle cx="0" cy="0" r="28" fill="none" stroke="#fff" strokeWidth="0.5" opacity="0.5" />
          <text x="0" y="4" textAnchor="middle" fontSize="10" fill="#334155" fontFamily="sans-serif" fontWeight="900" letterSpacing="2" style={{ textShadow: '0 1px 0 rgba(255,255,255,0.5)' }}>AERO</text>
        </g>
      </svg>
    </div>
  );
};