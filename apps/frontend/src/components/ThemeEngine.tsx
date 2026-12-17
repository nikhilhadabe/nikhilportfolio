"use client";

import { useState, useEffect } from "react";

export function useThemeEngine() {
  const [glow, setGlow] = useState(20);
  const [primaryColor, setPrimaryColor] = useState("#00f3ff");

  useEffect(() => {
    document.documentElement.style.setProperty("--neon-glow-intensity", `${glow}px`);
    document.documentElement.style.setProperty("--neon-blue", primaryColor);
  }, [glow, primaryColor]);

  return { glow, setGlow, primaryColor, setPrimaryColor };
}

export function ThemeSwitcher() {
  const { glow, setGlow, primaryColor, setPrimaryColor } = useThemeEngine();

  return (
    <div className="fixed bottom-32 right-8 z-[100] glass p-6 rounded-3xl border border-white/10 w-64 backdrop-blur-2xl">
      <h6 className="text-[10px] font-black uppercase tracking-widest mb-6 opacity-40">System_Calibration</h6>
      
      <div className="space-y-6">
        <div>
          <label className="text-[9px] uppercase font-bold text-cyan-400 block mb-3 tracking-tighter">Glow_Intensity</label>
          <input 
            type="range" min="5" max="50" value={glow} 
            onChange={(e) => setGlow(parseInt(e.target.value))}
            className="w-full accent-cyan-400 bg-white/5 rounded-lg appearance-none h-1"
          />
        </div>

        <div>
          <label className="text-[9px] uppercase font-bold text-purple-400 block mb-3 tracking-tighter">Primary_Frequency</label>
          <div className="flex gap-3">
            {["#00f3ff", "#bc13fe", "#ff0055", "#00ff88"].map(c => (
              <button 
                key={c}
                onClick={() => setPrimaryColor(c)}
                className="w-8 h-8 rounded-full border border-white/10"
                style={{ background: c, boxShadow: primaryColor === c ? `0 0 10px ${c}` : 'none' }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
