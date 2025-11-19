import React from 'react';
import { ControlPanelProps } from '../types';
import { Power, Wind } from 'lucide-react';

export const ControlPanel: React.FC<ControlPanelProps> = ({ isOn, speedLevel, onToggle, onSpeedChange }) => {
  return (
    <div className="bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-3xl p-8 w-full max-w-md shadow-2xl flex flex-col gap-8 z-10">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-700 pb-4">
        <div className="flex items-center gap-2 text-sky-400">
           <Wind className={`w-6 h-6 ${isOn ? 'animate-pulse' : ''}`} />
           <span className="font-bold tracking-widest text-sm uppercase">Control Unit</span>
        </div>
        <div className={`w-2 h-2 rounded-full ${isOn ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-500 shadow-[0_0_10px_#ef4444]'} transition-all duration-500`}></div>
      </div>

      {/* Main Switch */}
      <div className="flex justify-center">
        <button
          onClick={onToggle}
          className={`
            relative group w-24 h-24 rounded-full flex items-center justify-center border-4 transition-all duration-300
            ${isOn 
              ? 'bg-slate-700 border-sky-500 shadow-[0_0_30px_rgba(14,165,233,0.3)]' 
              : 'bg-slate-900 border-slate-600 hover:border-slate-500'}
          `}
        >
          <Power className={`w-10 h-10 transition-all duration-300 ${isOn ? 'text-sky-400 scale-110' : 'text-slate-500 group-hover:text-slate-300'}`} />
          {isOn && <div className="absolute inset-0 rounded-full border border-sky-400 animate-ping opacity-20"></div>}
        </button>
      </div>

      {/* Speed Slider */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between text-xs font-medium text-slate-400 uppercase tracking-wider">
          <span>RPM Low</span>
          <span>{speedLevel}%</span>
          <span>RPM High</span>
        </div>
        
        <div className="relative h-12 w-full">
           {/* Track Background (Centered Vertically) */}
           <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-3 bg-slate-900 rounded-full shadow-inner border border-slate-800 overflow-hidden">
              {/* Fill Bar */}
              <div 
                className="h-full bg-gradient-to-r from-sky-900 to-sky-500 transition-all duration-100 ease-linear opacity-80"
                style={{ width: `${speedLevel}%` }}
              />
           </div>
           
           {/* Range Input (Covers Entire Area) */}
           <input
            type="range"
            min="1"
            max="100"
            value={speedLevel}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20 m-0 p-0"
          />

          {/* Custom Thumb (Visual Only - Centered Vertically) */}
          <div 
            className="absolute top-1/2 -translate-y-1/2 h-8 w-8 bg-slate-200 rounded-full shadow-lg border-4 border-slate-800 pointer-events-none transition-all duration-75 ease-linear z-10"
            style={{ left: `calc(${speedLevel}% - 16px)` }}
          >
             <div className="w-full h-full flex items-center justify-center">
                <div className="w-2 h-2 bg-slate-800 rounded-full opacity-50"></div>
             </div>
          </div>
        </div>
      </div>

      {/* Status Readout */}
      <div className="grid grid-cols-2 gap-4 pt-2">
         <div className="bg-slate-900 rounded-xl p-3 flex flex-col items-center justify-center border border-slate-800">
            <span className="text-[10px] uppercase text-slate-500 font-bold">Status</span>
            <span className={`text-lg font-mono font-bold ${isOn ? 'text-green-400' : 'text-slate-600'}`}>
               {isOn ? 'ACTIVE' : 'STANDBY'}
            </span>
         </div>
         <div className="bg-slate-900 rounded-xl p-3 flex flex-col items-center justify-center border border-slate-800">
            <span className="text-[10px] uppercase text-slate-500 font-bold">Current Load</span>
            <span className={`text-lg font-mono font-bold ${isOn ? 'text-sky-400' : 'text-slate-600'}`}>
               {isOn ? speedLevel : 0}<small className="text-xs ml-1 text-slate-600">%</small>
            </span>
         </div>
      </div>

    </div>
  );
};