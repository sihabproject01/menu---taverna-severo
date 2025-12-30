
import React from 'react';

interface HeaderProps {
  brand: string;
  tagline: string;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ brand, tagline, title }) => {
  return (
    <header className="flex flex-col items-center justify-center gap-6 border-b-2 border-[#C08B3A] pb-10">
      {/* Detailed Stone Arch Logo Implementation */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-[180px] h-[80px] flex items-end justify-center gap-1.5">
           {/* Left Arch */}
           <div className="relative w-12 h-14 border-[3px] border-[#8D603A] border-b-0 rounded-t-full flex items-center justify-center overflow-hidden stone-texture" style={{backgroundColor: '#C08B3A'}}>
             <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, #5C3E2A 5px, #5C3E2A 10px)'}}></div>
             <div className="w-full h-[3px] bg-[#5C3E2A] absolute top-1/2"></div>
           </div>
           
           {/* Center Larger Arch */}
           <div className="relative w-16 h-20 border-[4px] border-[#5C3E2A] border-b-0 rounded-t-full flex items-center justify-center overflow-hidden stone-texture mb-2" style={{backgroundColor: '#8D603A'}}>
              <div className="absolute inset-0 opacity-40" style={{backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 8px, #C08B3A 8px, #C08B3A 16px)'}}></div>
              <div className="w-full h-[4px] bg-[#5C3E2A] absolute top-1/3"></div>
              <div className="w-full h-[4px] bg-[#5C3E2A] absolute top-2/3"></div>
           </div>

           {/* Right Arch */}
           <div className="relative w-12 h-14 border-[3px] border-[#8D603A] border-b-0 rounded-t-full flex items-center justify-center overflow-hidden stone-texture" style={{backgroundColor: '#C08B3A'}}>
             <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, #5C3E2A 5px, #5C3E2A 10px)'}}></div>
             <div className="w-full h-[3px] bg-[#5C3E2A] absolute top-1/2"></div>
           </div>
        </div>

        <div className="text-center">
          <h1 className="font-logo text-5xl sm:text-7xl font-black tracking-tighter text-[#5C3E2A] leading-[0.8]">
            <span className="text-[#C08B3A]">TAVERNA</span><br/>
            SEVERO
          </h1>
          <p className="font-display text-sm sm:text-base tracking-[0.3em] font-bold text-[#C08B3A] mt-4 border-t border-[#C08B3A] pt-2">
            {tagline}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <h2 className="font-display text-2xl sm:text-4xl font-black uppercase text-[#5C3E2A] tracking-[0.2em] opacity-90 italic">
          — {title} —
        </h2>
      </div>
    </header>
  );
};

export default Header;
