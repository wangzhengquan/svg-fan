import React, { useState } from 'react';
import { Fan } from './components/Fan';
import { ControlPanel } from './components/ControlPanel';
import { FanState } from './types';

const App: React.FC = () => {
  const [fanState, setFanState] = useState<FanState>({
    isOn: false,
    speedLevel: 50,
  });

  const toggleFan = () => {
    setFanState((prev) => ({ ...prev, isOn: !prev.isOn }));
  };

  const handleSpeedChange = (newSpeed: number) => {
    setFanState((prev) => ({ ...prev, speedLevel: newSpeed }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-4 overflow-hidden relative">
      
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-sky-500/5 rounded-full blur-3xl"></div>
         <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-blue-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-4xl flex flex-col md:flex-row items-center justify-center gap-12 z-10">
        
        {/* The Fan Graphic */}
        <div className="flex-1 w-full flex justify-center transform scale-100 md:scale-110 transition-transform duration-700">
          <Fan 
            isOn={fanState.isOn} 
            speedLevel={fanState.speedLevel} 
          />
        </div>

        {/* The Controls */}
        <div className="flex-1 w-full flex justify-center md:justify-start">
          <ControlPanel 
            isOn={fanState.isOn} 
            speedLevel={fanState.speedLevel}
            onToggle={toggleFan}
            onSpeedChange={handleSpeedChange}
          />
        </div>

      </div>
    </div>
  );
};

export default App;