
import React from 'react';
import { MenuItem } from '../types';

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
}

const MenuSection: React.FC<MenuSectionProps> = ({ title, items }) => {
  return (
    <section className="flex flex-col group">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-[2px] w-6 bg-[#C08B3A]"></div>
        <h3 className="font-display text-[#5C3E2A] text-2xl font-black tracking-widest uppercase">
          {title}
        </h3>
        <div className="flex-grow h-[1px] bg-gradient-to-r from-[#C08B3A] to-transparent"></div>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((item, index) => (
          <div key={index} className="flex justify-between items-end gap-2 group/item hover:translate-x-1 transition-transform cursor-default">
            <span className="font-display text-base sm:text-lg font-bold uppercase tracking-tight leading-none text-[#2C2A28] group-hover/item:text-[#C08B3A] transition-colors">
              {item.name}
            </span>
            <div className="flex-grow border-b border-dotted border-[#5C3E2A]/30 mb-1 mx-2"></div>
            <span className="font-display text-base sm:text-lg font-black text-[#5C3E2A] whitespace-nowrap">
              {item.price}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
