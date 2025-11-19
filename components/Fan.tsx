import React, { useEffect, useRef, useState } from 'react';
import { FanProps } from '../types';
import { MAX_SPEED_MULTIPLIER, INERTIA_FACTOR } from '../constants';

export const Fan: React.FC<FanProps> = ({ isOn, speedLevel }) => {
  const [rotation, setRotation] = useState(0);
  const requestRef = useRef<number>(0);
  const currentSpeedRef = useRef(0); // Current degrees per frame
  
  // Physics loop for momentum (inertia)
  const animate = () => {
    // Calculate target speed based on props
    // Map speedLevel (1-100) to rotation speed
    const targetSpeed = isOn ? (speedLevel / 100) * MAX_SPEED_MULTIPLIER : 0;

    // Smoothly interpolate current speed towards target speed (Inertia)
    const diff = targetSpeed - currentSpeedRef.current;
    currentSpeedRef.current += diff * INERTIA_FACTOR;

    // If speed is very low and target is 0, stop completely to save resources
    if (!isOn && Math.abs(currentSpeedRef.current) < 0.05) {
      currentSpeedRef.current = 0;
    }

    if (currentSpeedRef.current !== 0) {
      setRotation(prev => (prev + currentSpeedRef.current) % 360);
      requestRef.current = requestAnimationFrame(animate);
    } else if (isOn) {
       // Even if speed is 0 but it's ON (just starting), we need loop
       requestRef.current = requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isOn, speedLevel]);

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
    <div className="relative w-full max-w-md aspect-[3/4] mx-auto flex items-center justify-center">
      <svg viewBox="-200 -300 400 600" className="w-full h-full drop-shadow-2xl filter">
        <defs>
          {/* Metallic Gradients */}
          <linearGradient id="metalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="50%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          
          <linearGradient id="bladeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
             <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.9" />
             <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.8" />
          </linearGradient>

          <radialGradient id="cageGradient">
            <stop offset="70%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </radialGradient>

          <radialGradient id="centerCapGradient">
             <stop offset="0%" stopColor="#38bdf8" />
             <stop offset="80%" stopColor="#0284c7" />
             <stop offset="100%" stopColor="#0ea5e9" />
          </radialGradient>

           <filter id="blurMotion" x="-50%" y="-50%" width="200%" height="200%">
            {/* Only apply blur if speed is high to simulate motion blur */}
            <feGaussianBlur in="SourceGraphic" stdDeviation={currentSpeedRef.current > 15 ? "2" : "0"} />
          </filter>
        </defs>

        {/* --- Stand & Base --- */}
        <g transform="translate(0, 180)">
           {/* Base Plate */}
           <ellipse cx="0" cy="100" rx="120" ry="30" fill="url(#metalGradient)" className="shadow-lg" />
           {/* Stand Pole */}
           <path d="M-15,100 L-10,-120 L10,-120 L15,100 Z" fill="#475569" />
           {/* Control Box Connector */}
           <rect x="-20" y="80" width="40" height="20" rx="5" fill="#334155" />
        </g>

        {/* --- Motor Housing (Behind Cage) --- */}
        <g transform="translate(0, -50)">
           <path d="M-40,-40 C-60,-20 -60,20 -40,60 L40,60 C60,20 60,-20 40,-40 Z" fill="#334155" />
           <circle cx="0" cy="0" r="50" fill="#1e293b" />
        </g>

        {/* --- Back Cage --- */}
        <g transform="translate(0, -50)">
          <circle cx="0" cy="0" r="160" fill="none" stroke="#94a3b8" strokeWidth="4" />
          <circle cx="0" cy="0" r="100" fill="none" stroke="#94a3b8" strokeWidth="1" opacity="0.5" />
          <g opacity="0.4">
            {generateCageLines(24, 160, 40)}
          </g>
        </g>

        {/* --- Spinning Blades --- */}
        <g transform={`translate(0, -50) rotate(${rotation})`} filter="url(#blurMotion)">
          {/* Blade 1 */}
          <path 
            d="M0,0 C20,-30 80,-80 130,-60 C150,-50 140,-10 120,10 C80,40 20,20 0,0" 
            fill="url(#bladeGradient)" 
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          {/* Blade 2 */}
          <path 
            d="M0,0 C20,-30 80,-80 130,-60 C150,-50 140,-10 120,10 C80,40 20,20 0,0" 
            fill="url(#bladeGradient)" 
            stroke="#cbd5e1"
            strokeWidth="1"
            transform="rotate(120)"
          />
          {/* Blade 3 */}
          <path 
            d="M0,0 C20,-30 80,-80 130,-60 C150,-50 140,-10 120,10 C80,40 20,20 0,0" 
            fill="url(#bladeGradient)" 
            stroke="#cbd5e1"
            strokeWidth="1"
            transform="rotate(240)"
          />
          
          {/* Inner Motor Cap (Spins with blades) */}
          <circle cx="0" cy="0" r="15" fill="#475569" />
        </g>

        {/* --- Front Cage --- */}
        <g transform="translate(0, -50)">
           {/* Outer Rim */}
          <circle cx="0" cy="0" r="160" fill="none" stroke="url(#metalGradient)" strokeWidth="6" />
          
          {/* Spokes */}
          <g opacity="0.8">
             {generateCageLines(48, 160, 30)}
          </g>
          
          {/* Concentric Wire Rings */}
          <circle cx="0" cy="0" r="130" fill="none" stroke="#e2e8f0" strokeWidth="1" opacity="0.6" />
          <circle cx="0" cy="0" r="90" fill="none" stroke="#e2e8f0" strokeWidth="1" opacity="0.6" />
          <circle cx="0" cy="0" r="50" fill="none" stroke="#e2e8f0" strokeWidth="1" opacity="0.6" />

          {/* Center Logo Plate */}
          <circle cx="0" cy="0" r="30" fill="url(#metalGradient)" stroke="#e2e8f0" strokeWidth="2" />
          <circle cx="0" cy="0" r="25" fill="none" stroke="#cbd5e1" strokeWidth="1" />
          <text x="0" y="5" textAnchor="middle" fontSize="10" fill="#1e293b" fontFamily="sans-serif" fontWeight="bold" letterSpacing="1">AERO</text>
        </g>
      </svg>
    </div>
  );
};