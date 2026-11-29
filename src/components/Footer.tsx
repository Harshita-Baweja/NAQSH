import React from 'react';
import { useAtelier } from '../context/AtelierContext';

export const Footer: React.FC = () => {
  const { setActiveTab } = useAtelier();

  return (
    <footer className="w-full bg-[#ebe8e3] border-t border-[#e5e2dd] pt-12 pb-24 md:pb-16 px-4 md:px-8 text-[#4b4640]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        
        {/* Brand Column */}
        <div className="flex flex-col">
          <span className="font-display text-[26px] tracking-[0.24em] uppercase text-[#1c1c19] mb-2 font-normal">
            NAQSH
          </span>
          <p className="font-sans text-[12.5px] leading-relaxed max-w-xs text-[#4b4640]">
            The Atelier of Ancestral Prêt. Preserving endangered hand-spinning and natural-dye clusters into contemporary structural silhouettes.
          </p>
          <div className="mt-4 flex items-center gap-2 text-[#944924]">
            <span className="material-symbols-outlined text-[18px]">verified</span>
            <span className="font-sans text-[11px] uppercase tracking-wider font-semibold">
              Certified GI Handloom Guilds
            </span>
          </div>
        </div>

        {/* Navigation Collections */}
        <div>
          <h4 className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#1c1c19] font-semibold mb-3">
            Seasonal Archives
          </h4>
          <ul className="flex flex-col gap-2 font-sans text-[12.5px]">
            <li>
              <button onClick={() => setActiveTab('collections')} className="hover:text-[#944924] transition-colors">
                The Architectural Sari [Chapter IV]
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('collections')} className="hover:text-[#944924] transition-colors">
                Sculpted Chanderi Angrakhas
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('collections')} className="hover:text-[#944924] transition-colors">
                Wild Tussar Silk Assemblies
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('collections')} className="hover:text-[#944924] transition-colors">
                Dhamadka Ajrakh Tailoring
              </button>
            </li>
          </ul>
        </div>

        {/* Artisanal Heritage */}
        <div>
          <h4 className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#1c1c19] font-semibold mb-3">
            Artisan Continuum
          </h4>
          <ul className="flex flex-col gap-2 font-sans text-[12.5px]">
            <li>
              <button onClick={() => setActiveTab('journal')} className="hover:text-[#944924] transition-colors">
                Archival Craft Journal
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('lookbook')} className="hover:text-[#944924] transition-colors">
                Lookbook Plate Compendium
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('account')} className="hover:text-[#944924] transition-colors">
                GI Weave Code Verification
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('account')} className="hover:text-[#944924] transition-colors">
                Bespoke Fit Calibration
              </button>
            </li>
          </ul>
        </div>

        {/* Concierge & Legal */}
        <div>
          <h4 className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#1c1c19] font-semibold mb-3">
            Atelier Concierge
          </h4>
          <p className="font-sans text-[12px] leading-relaxed mb-3">
            Private salon appointments &amp; bespoke master consultations in New Delhi and Mumbai.
          </p>
          <p className="font-sans text-[12px] text-[#1c1c19] font-semibold">
            concierge@atelier-naqsh.com
          </p>
          <p className="font-sans text-[12px] text-[#4b4640] mt-1">
            +91 11 4082 8900
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-[#d8d0c5] flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-[11px] text-[#7c766f]">
        <div className="flex flex-wrap gap-4 uppercase tracking-wider">
          <span>© 2025 NAQSH ATELIER</span>
          <span>•</span>
          <span>All Heirlooms Hand-Registered</span>
          <span>•</span>
          <span>GI Registry Compliant</span>
        </div>
        <div className="flex items-center gap-4 uppercase tracking-widest text-[#4b4640]">
          <span>New Delhi</span>
          <span>•</span>
          <span>Varanasi</span>
          <span>•</span>
          <span>Chanderi</span>
          <span>•</span>
          <span>Kutch</span>
        </div>
      </div>
    </footer>
  );
};
