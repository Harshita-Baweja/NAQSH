import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';
import { ProductCard } from '../components/ProductCard';

export const SearchView: React.FC = () => {
  const { products, searchQuery, setSearchQuery } = useAtelier();
  const [activeCluster, setActiveCluster] = useState<string | null>(null);

  const clusters = [
    { name: 'Chanderi', origin: 'Madhya Pradesh' },
    { name: 'Maheshwar', origin: 'Narmada Valley' },
    { name: 'Kutch', origin: 'Gujarat' },
    { name: 'Varanasi', origin: 'Uttar Pradesh' },
    { name: 'Ajrakh', origin: 'Dhamadka' }
  ];

  const results = products.filter(p => {
    const matchesSearch = searchQuery.trim() === '' || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.craft.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCluster = !activeCluster || 
      p.craft.toLowerCase().includes(activeCluster.toLowerCase()) || 
      p.origin.toLowerCase().includes(activeCluster.toLowerCase());

    return matchesSearch && matchesCluster;
  });

  return (
    <div className="flex flex-col w-full pb-24 max-w-7xl mx-auto px-4 md:px-8 pt-6">
      <div className="mb-6">
        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#944924] font-semibold">
          Artisanal Discovery
        </span>
        <h1 className="font-display text-[28px] md:text-[36px] text-[#1c1c19] mt-1">
          Search the Archives
        </h1>
        
        {/* Search Input */}
        <div className="mt-4 relative max-w-2xl">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by silhouette, weave (Chanderi, Bandhani), or craft..."
            className="w-full h-14 pl-12 pr-4 bg-white border border-[#e5e2dd] font-sans text-[14px] text-[#1c1c19] placeholder:text-[#7c766f] outline-none shadow-sm focus:border-[#1c1c19]"
          />
          <span className="material-symbols-outlined text-[24px] text-[#7c766f] absolute left-3.5 top-4">
            search
          </span>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-4 text-[#7c766f] hover:text-[#1c1c19]"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          )}
        </div>

        {/* Weaver Clusters Quick Selector */}
        <div className="flex items-center gap-2 mt-4 overflow-x-auto no-scrollbar pb-1">
          <span className="font-sans text-[11px] uppercase tracking-wider text-[#4b4640] shrink-0">
            Weaving Clusters:
          </span>
          {clusters.map(cl => (
            <button
              key={cl.name}
              onClick={() => setActiveCluster(activeCluster === cl.name ? null : cl.name)}
              className={`px-3 py-1 rounded-full font-sans text-[11px] uppercase tracking-wider shrink-0 transition-colors ${
                activeCluster === cl.name 
                  ? 'bg-[#1c1c19] text-white' 
                  : 'bg-[#f0ede9] text-[#1c1c19] hover:bg-[#ebe8e3]'
              }`}
            >
              {cl.name}
            </button>
          ))}
          {activeCluster && (
            <button
              onClick={() => setActiveCluster(null)}
              className="text-[11px] font-sans text-[#944924] underline uppercase shrink-0 ml-1"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <span className="font-sans text-[12px] uppercase tracking-wider text-[#4b4640]">
          Showing {results.length} results
        </span>
      </div>

      {results.length === 0 ? (
        <div className="p-8 text-center bg-white border border-[#e5e2dd] max-w-md mx-auto my-8">
          <p className="font-display text-[20px] text-[#1c1c19] mb-1">No weaves match your inquiry</p>
          <p className="font-sans text-[13px] text-[#4b4640] mb-4">Try searching for "Angrakha", "Sari", "Chanderi", or "Tussar".</p>
          <button 
            onClick={() => { setSearchQuery(''); setActiveCluster(null); }}
            className="px-4 py-2 bg-[#1c1c19] text-white font-sans text-[11px] uppercase tracking-widest"
          >
            Reset Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 md:gap-x-6 gap-y-7">
          {results.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
