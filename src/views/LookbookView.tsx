import React from 'react';
import { useAtelier } from '../context/AtelierContext';

export const LookbookView: React.FC = () => {
  const { setActiveTab, viewProduct, products } = useAtelier();

  return (
    <div className="flex flex-col w-full pb-24 max-w-5xl mx-auto px-4 md:px-8 pt-6">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#944924] font-semibold">
          Editorial Chapter IV
        </span>
        <h1 className="font-display text-[32px] md:text-[46px] text-[#1c1c19] mt-2 mb-3 leading-tight">
          The Architectural Sari
        </h1>
        <p className="font-sans text-[14px] text-[#4b4640] leading-relaxed">
          Photographed on location across ancient sandstone cloisters. A study of proportion, gossamer translucence, and ancestral geometries.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {/* Editorial Frame 1 */}
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-3/5 aspect-[4/5] overflow-hidden bg-[#e5e2dd]">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAMxRsuzFSTDdzdTfgDGWNYKvrXq1mKKu-R4MhHi62DfMdqm3Z9mlFYD2U4aLI6IbWFcak3Fv8PqX0AnnDwph3Xyrx7d7pE1Yk1eSE0uEM7BoBz2saArx3dQ1--mJGgGW2IJ3gnJVa-3ZEEysQz5aalYuSY36Y4uAxOrqFaasj9VDrm6yg1VDVru35zUX_a6bpgvuQ-gQn4IlBpoDTOZF1VZgLAN7Lu3XkK-temkfgAmKVDfL4m9YWBQ" 
              alt="Editorial frame 1"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full md:w-2/5 flex flex-col justify-center">
            <span className="font-sans text-[11px] uppercase tracking-widest text-[#7c766f]">Plate 01 // 04</span>
            <h3 className="font-display text-[24px] text-[#1c1c19] mt-1 mb-2">The Structured Obsidian Sari</h3>
            <p className="font-sans text-[13px] text-[#4b4640] leading-relaxed mb-4">
              Draped from featherweight 70/30 Chanderi with concealed interior tailoring pleats that hold structure across hours of evening celebration.
            </p>
            <button 
              onClick={() => {
                const p = products.find(prod => prod.id === "obsidian-draped-sari") || products[0];
                viewProduct(p);
              }}
              className="self-start px-5 py-2.5 bg-[#1c1c19] text-white font-sans text-[11px] uppercase tracking-widest hover:bg-[#944924]"
            >
              Examine Silhouette
            </button>
          </div>
        </div>

        {/* Editorial Frame 2 */}
        <div className="flex flex-col md:flex-row-reverse gap-6 items-center">
          <div className="w-full md:w-3/5 aspect-[4/5] overflow-hidden bg-[#e5e2dd]">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZOhCUUTuUdTbiv-NPKj0S4rv2ZXVUWa5QueMFz-aK9N_eQqRL7R0uKik2BGqF6Px1s97J8EcLBfFhmsXebXGJ3gF1Wq_kTPIj80_oAHsQfa7Y4c8yAWQK5pXxQrcBunWzQDkUA59Z9PReFvyQM34KxmGVcMPh5ejGzG51MNnfI1Jf-v3WSq7xSC3oNuR89Sz6el3OAvD9Mg_YtwAqu_NkABqokfexH9TW_lngYXkA9Al73Vtx_wLvNw" 
              alt="Editorial frame 2"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full md:w-2/5 flex flex-col justify-center">
            <span className="font-sans text-[11px] uppercase tracking-widest text-[#7c766f]">Plate 02 // 04</span>
            <h3 className="font-display text-[24px] text-[#1c1c19] mt-1 mb-2">Tussar Pleated Kurta Ensemble</h3>
            <p className="font-sans text-[13px] text-[#4b4640] leading-relaxed mb-4">
              Wild forest silk gathered with micro-tucks across the yoke, creating an architectural drape that echoes temple pilasters.
            </p>
            <button 
              onClick={() => {
                const p = products.find(prod => prod.id === "ivory-chanderi-angrakha") || products[1];
                viewProduct(p);
              }}
              className="self-start px-5 py-2.5 bg-[#1c1c19] text-white font-sans text-[11px] uppercase tracking-widest hover:bg-[#944924]"
            >
              Examine Silhouette
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
