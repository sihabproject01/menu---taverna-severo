
import React from 'react';

interface FooterProps {
  address: string;
  phone: string;
  igLink: string;
}

const Footer: React.FC<FooterProps> = ({ address, phone, igLink }) => {
  return (
    <footer className="mt-12 pt-10 border-t-4 border-[#5C3E2A] flex flex-col md:flex-row justify-between items-center md:items-center gap-8">
      {/* Address and Social */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
        <p className="text-sm sm:text-base font-display font-bold text-[#5C3E2A] max-w-xs leading-relaxed">
          {address}
        </p>
        <a 
          href={igLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center gap-3 bg-[#5C3E2A] text-white px-6 py-2 rounded-full hover:bg-[#C08B3A] transition-all transform hover:scale-105"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-12 transition-transform">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          <span className="text-xs uppercase font-black tracking-[0.2em]">Seguici su Instagram</span>
        </a>
      </div>

      {/* Booking / Phone Section */}
      <div className="relative group cursor-pointer">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:right-0 bg-[#C08B3A] text-white text-[10px] font-black uppercase px-3 py-1 tracking-widest rounded-sm rotate-2">
          Ordina Ora
        </div>
        <div className="flex flex-col items-center md:items-end">
          <p className="font-handwritten text-5xl sm:text-7xl text-[#5C3E2A] leading-none py-2 hover:text-[#C08B3A] transition-colors drop-shadow-sm">
            {phone}
          </p>
          <p className="text-[10px] font-display font-bold uppercase tracking-[0.4em] text-[#C08B3A]">
            Dal 19xx • Roma Nord
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
