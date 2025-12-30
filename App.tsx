
import React from 'react';
import Header from './components/Header';
import MenuSection from './components/MenuSection';
import Footer from './components/Footer';
import { MenuData } from './types';

const MENU_DATA: MenuData = {
  header: {
    brand: "TAVERNA SEVERO",
    tagline: "SEMPLICITÀ ALL'ITALIANA",
    title: "MENÙ D'ASPORTO"
  },
  left_column: {
    "ANTIPASTI": [
      { "name": "SUPPLÌ AL POMODORO", "price": "2,00€" },
      { "name": "SUPPLÌ AL RAGÙ", "price": "2,50€" },
      { "name": "SUPPLÌ NDUJA", "price": "3,00€" },
      { "name": "CROCCHETTE DI PATATE", "price": "2,00€" },
      { "name": "OLIVE ALL'ASCOLANA", "price": "6,00€" },
      { "name": "CREMINI ALL'ASCOLANA", "price": "6,00€" },
      { "name": "BACCALÀ", "price": "4,00€" },
      { "name": "BRUSCHETTA CON SALSICCIA", "price": "4,00€" },
      { "name": "BRUSCHETTA CON POMODORO", "price": "3,00€" },
      { "name": "BRUSCHETTA STRACCIATA E ALICI", "price": "4,00€" }
    ],
    "PIZZA": [
      { "name": "MARGHERITA", "price": "7,00€" },
      { "name": "MARINARA", "price": "6,00€" },
      { "name": "NAPOLI", "price": "8,00€" },
      { "name": "FUNGHI", "price": "8,00€" },
      { "name": "CAPRICCIOSA", "price": "9,00€" },
      { "name": "DIAVOLA", "price": "8,00€" },
      { "name": "4 FORMAGGI", "price": "9,00€" },
      { "name": "BOSCAIOLA", "price": "9,00€" },
      { "name": "VEGETARIANA", "price": "9,00€" },
      { "name": "ZUCCA E SALSICCIA", "price": "9,00€" },
      { "name": "CALZONE CLASSICO", "price": "7,00€" },
      { "name": "CROSTINO AL PROSCIUTTO", "price": "7,00€" },
      { "name": "CROSTINO CON ALICI", "price": "7,00€" },
      { "name": "CROSTINO CON SALSICCIA", "price": "7,00€" }
    ]
  },
  right_column: {
    "PRIMI": [
      { "name": "BUCATINI ALL'AMATRICIANA", "price": "11,00€" },
      { "name": "SPAGHETTI CARBONARA", "price": "11,00€" },
      { "name": "TONNARELLI CACIO E PEPE", "price": "11,00€" },
      { "name": "RIGATONI ALLA \"TAVERNA\"", "price": "11,00€" },
      { "name": "CANNELLONI", "price": "11,00€" }
    ],
    "DALLA CUCINA": [
      { "name": "TRIPPA", "price": "14,00€" },
      { "name": "CODA ALLA VACCINARA", "price": "16,00€" },
      { "name": "BRASATO", "price": "16,00€" },
      { "name": "VITELLA AL FORNO CON PATATE", "price": "16,00€" },
      { "name": "SALSICCIA E PATATE", "price": "10,00€" },
      { "name": "SCAMORZA AL FORNO", "price": "6,00€" },
      { "name": "MELANZANA ALLA PARMIGIANA", "price": "8,00€" },
      { "name": "FAGIOLI CON SALSICCIA", "price": "8,00€" }
    ],
    "CONTORNI": [
      { "name": "PATATE AL FORNO", "price": "4,00€" },
      { "name": "PATATE FRITTE", "price": "4,00€" },
      { "name": "CICORIA", "price": "4,00€" },
      { "name": "BROCCOLETTI", "price": "4,00€" },
      { "name": "VERDURE GRIGLIATE", "price": "7,00€" }
    ],
    "BIBITE": [
      { "name": "COCA COLA IN LATTINA 33cl", "price": "2,00€" },
      { "name": "BIRRA IN LATTINA 33cl", "price": "2,00€" },
      { "name": "BIRRA GRANDE 66cl", "price": "4,00€" },
      { "name": "BIRRA ARTIGIANALE", "price": "6,00€" },
      { "name": "VINO DELLA CASA", "price": "10,00€" }
    ]
  },
  footer: {
    callout: "PER LA CARNE ALLA BRACE\nCHIEDI ALLO STAFF!",
    address: "Via Lugnano in Teverina, 13 - 00181 Roma  ©  Taverna Severo",
    phone: "0684960477"
  }
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-12 selection:bg-[#C08B3A] selection:text-white">
      <div className="max-w-[1152px] w-full bg-paper menu-border p-8 sm:p-16 relative shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border-[#5C3E2A]">
        {/* Decorative Corner Ornaments */}
        <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#C08B3A]"></div>
        <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#C08B3A]"></div>
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#C08B3A]"></div>
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#C08B3A]"></div>

        <Header 
          brand={MENU_DATA.header.brand} 
          tagline={MENU_DATA.header.tagline} 
          title={MENU_DATA.header.title} 
        />

        <main className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-x-12 mt-12 mb-16 relative">
          {/* Left Column */}
          <div className="flex flex-col gap-12">
            {Object.entries(MENU_DATA.left_column).map(([title, items]) => (
              <MenuSection key={title} title={title} items={items} />
            ))}
            
            <div className="mt-auto pt-8 border-t border-[#C08B3A]/20">
              <p className="text-[#C08B3A] font-display font-black text-xl tracking-tight uppercase leading-tight whitespace-pre-line text-center md:text-left animate-pulse">
                {MENU_DATA.footer.callout}
              </p>
            </div>
          </div>

          {/* Elegant Vertical Divider */}
          <div className="hidden md:flex flex-col items-center justify-between py-8">
             <div className="w-[1px] h-[45%] bg-gradient-to-b from-transparent via-[#C08B3A] to-[#C08B3A]"></div>
             <div className="w-2 h-2 rounded-full border border-[#C08B3A] my-4"></div>
             <div className="w-[1px] h-[45%] bg-gradient-to-t from-transparent via-[#C08B3A] to-[#C08B3A]"></div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-12">
            {Object.entries(MENU_DATA.right_column).map(([title, items]) => (
              <MenuSection key={title} title={title} items={items} />
            ))}
          </div>
        </main>

        <Footer 
          address={MENU_DATA.footer.address} 
          phone={MENU_DATA.footer.phone} 
          igLink="https://www.instagram.com/tavernasevero?igsh=MXFwcGd3NWdtMXBuMQ==" 
        />
      </div>
    </div>
  );
}

export default App;
