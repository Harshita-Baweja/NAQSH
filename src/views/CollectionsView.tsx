import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';
import { ProductCard } from '../components/ProductCard';

export const CollectionsView: React.FC = () => {
  const { 
    products, 
    selectedCraftFilter, 
    setSelectedCraftFilter,
    setActiveTab
  } = useAtelier();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedFabric, setSelectedFabric] = useState<string>('all');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string | null>('M');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');
  const [displayCount, setDisplayCount] = useState<number>(6);

  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showFabricDropdown, setShowFabricDropdown] = useState(false);

  // Filter items
  let filtered = products.filter(p => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (selectedCraftFilter && !p.craft.toLowerCase().includes(selectedCraftFilter.toLowerCase())) return false;
    if (selectedFabric !== 'all' && !p.craftLabel.toLowerCase().includes(selectedFabric.toLowerCase())) return false;
    if (selectedSizeFilter && !p.sizes.includes(selectedSizeFilter) && !p.sizes.includes('Bespoke') && !p.sizes.includes('One Size')) return false;
    return true;
  });

  // Sort items
  if (sortBy === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  const displayedProducts = filtered.slice(0, displayCount);

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedCraftFilter(null);
    setSelectedFabric('all');
    setSelectedSizeFilter(null);
  };

  const activeFilterCount = (selectedCategory !== 'all' ? 1 : 0) + 
    (selectedCraftFilter ? 1 : 0) + 
    (selectedFabric !== 'all' ? 1 : 0) + 
    (selectedSizeFilter ? 1 : 0);

  return (
    <div className="flex flex-col w-full pb-20">
      
      {/* 1. Editorial Header Bar */}
      <header className="px-4 md:px-8 max-w-7xl mx-auto pt-6 pb-3 flex flex-col w-full">
        <div className="flex items-baseline justify-between mb-1">
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#944924] font-semibold">
            Pret &amp; Couture 2025
          </span>
          <span className="font-sans text-[11px] text-[#4b4640] tracking-wider">
            {products.length} Curated Pieces
          </span>
        </div>
        <h1 className="font-display text-[32px] md:text-[44px] text-[#1c1c19] tracking-tight mb-1">
          The Seasonal Archive
        </h1>
        <p className="font-sans text-[13px] md:text-[14px] text-[#4b4640] leading-relaxed max-w-xl">
          Heirloom weaves tailored for the contemporary wardrobe. Recontextualized for modern silhouettes.
        </p>
      </header>

      {/* 2. Sticky Filter & Sort Controller */}
      <section className="sticky top-16 z-40 bg-[#fcf9f4]/95 backdrop-blur-md pb-3 pt-2 border-b border-[#e5e2dd]/60">
        <div className="max-w-7xl mx-auto">
          
          <div className="overflow-x-auto no-scrollbar flex items-center gap-2 px-4 md:px-8">
            {/* Master Filter Trigger */}
            <button 
              onClick={resetAllFilters}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1c1c19] text-white rounded-full text-left shrink-0 shadow-sm transition-transform active:scale-95"
            >
              <span className="material-symbols-outlined text-[15px]">tune</span>
              <span className="font-sans text-[11px] uppercase tracking-wider font-semibold">
                Refine ({activeFilterCount})
              </span>
            </button>

            {/* Category Filter Pill */}
            <div className="relative shrink-0">
              <button 
                onClick={() => { setShowCategoryDropdown(!showCategoryDropdown); setShowFabricDropdown(false); }}
                className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full transition-colors font-sans text-[11px] tracking-wider uppercase ${
                  selectedCategory !== 'all' ? 'bg-[#ffdbcd] text-[#360f00] font-medium' : 'bg-[#f0ede9] text-[#1c1c19] hover:bg-[#ebe8e3]'
                }`}
              >
                <span>Category{selectedCategory !== 'all' ? `: ${selectedCategory}` : ''}</span>
                <span className="material-symbols-outlined text-[14px] text-[#4b4640]">keyboard_arrow_down</span>
              </button>

              {showCategoryDropdown && (
                <div className="absolute left-0 mt-2 w-48 bg-[#fcf9f4] border border-[#e5e2dd] shadow-xl p-2 z-50 flex flex-col gap-1">
                  {['all', 'kurtas', 'chanderi', 'pret', 'bandhani', 'dhotis', 'jewelry'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); setShowCategoryDropdown(false); }}
                      className="text-left px-3 py-1.5 text-[12px] font-sans uppercase tracking-wider hover:bg-[#f0ede9] text-[#1c1c19]"
                    >
                      {cat === 'all' ? 'All Categories' : cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Craft Filter Pill */}
            <div className="relative shrink-0">
              <button 
                onClick={() => setSelectedCraftFilter(selectedCraftFilter === 'Ajrakh' ? null : 'Ajrakh')}
                className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full font-sans text-[11px] tracking-wider uppercase transition-colors ${
                  selectedCraftFilter === 'Ajrakh'
                    ? 'bg-[#ffdbcd] text-[#360f00] font-medium'
                    : 'bg-[#f0ede9] text-[#1c1c19] hover:bg-[#ebe8e3]'
                }`}
              >
                <span>Craft: Ajrakh</span>
                {selectedCraftFilter === 'Ajrakh' && (
                  <span className="material-symbols-outlined text-[14px]">check</span>
                )}
              </button>
            </div>

            {/* Fabric Filter Pill */}
            <div className="relative shrink-0">
              <button 
                onClick={() => { setShowFabricDropdown(!showFabricDropdown); setShowCategoryDropdown(false); }}
                className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full font-sans text-[11px] tracking-wider uppercase transition-colors ${
                  selectedFabric !== 'all' ? 'bg-[#ffdbcd] text-[#360f00] font-medium' : 'bg-[#f0ede9] text-[#1c1c19] hover:bg-[#ebe8e3]'
                }`}
              >
                <span>Fabric{selectedFabric !== 'all' ? `: ${selectedFabric}` : ''}</span>
                <span className="material-symbols-outlined text-[14px] text-[#4b4640]">keyboard_arrow_down</span>
              </button>

              {showFabricDropdown && (
                <div className="absolute left-0 mt-2 w-48 bg-[#fcf9f4] border border-[#e5e2dd] shadow-xl p-2 z-50 flex flex-col gap-1">
                  {['all', 'Silk', 'Cotton', 'Chanderi', 'Tussar', 'Organza', 'Mulmul'].map(fab => (
                    <button
                      key={fab}
                      onClick={() => { setSelectedFabric(fab); setShowFabricDropdown(false); }}
                      className="text-left px-3 py-1.5 text-[12px] font-sans uppercase tracking-wider hover:bg-[#f0ede9] text-[#1c1c19]"
                    >
                      {fab === 'all' ? 'All Fabrics' : fab}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sort Toggle */}
            <button 
              onClick={() => {
                if (sortBy === 'newest') setSortBy('price-asc');
                else if (sortBy === 'price-asc') setSortBy('price-desc');
                else setSortBy('newest');
              }}
              className="flex items-center gap-1 px-3 py-1.5 bg-[#f6f3ee] text-[#4b4640] rounded-full shrink-0 ml-auto transition-colors hover:bg-[#ebe8e3]"
            >
              <span className="material-symbols-outlined text-[14px]">swap_vert</span>
              <span className="font-sans text-[11px] tracking-wider uppercase whitespace-nowrap">
                Sort: {sortBy === 'newest' ? 'Newest' : sortBy === 'price-asc' ? 'Price Low' : 'Price High'}
              </span>
            </button>
          </div>

          {/* Active Filter Tags Strip */}
          <div className="flex items-center gap-2 px-4 md:px-8 pt-2 overflow-x-auto no-scrollbar">
            <span className="font-sans text-[10px] text-[#4b4640] uppercase tracking-widest shrink-0">
              Applied:
            </span>
            
            {selectedCraftFilter && (
              <div className="inline-flex items-center gap-1 bg-[#ebe8e3] px-2.5 py-0.5 rounded-full text-[#1c1c19] shrink-0">
                <span className="font-sans text-[10px] tracking-wide">Craft: {selectedCraftFilter}</span>
                <button 
                  onClick={() => setSelectedCraftFilter(null)}
                  className="hover:text-[#944924] flex items-center"
                >
                  <span className="material-symbols-outlined text-[13px]">close</span>
                </button>
              </div>
            )}

            {selectedSizeFilter && (
              <div className="inline-flex items-center gap-1 bg-[#ebe8e3] px-2.5 py-0.5 rounded-full text-[#1c1c19] shrink-0">
                <span className="font-sans text-[10px] tracking-wide">Size: {selectedSizeFilter}</span>
                <button 
                  onClick={() => setSelectedSizeFilter(null)}
                  className="hover:text-[#944924] flex items-center"
                >
                  <span className="material-symbols-outlined text-[13px]">close</span>
                </button>
              </div>
            )}

            {selectedCategory !== 'all' && (
              <div className="inline-flex items-center gap-1 bg-[#ebe8e3] px-2.5 py-0.5 rounded-full text-[#1c1c19] shrink-0">
                <span className="font-sans text-[10px] tracking-wide">Category: {selectedCategory}</span>
                <button 
                  onClick={() => setSelectedCategory('all')}
                  className="hover:text-[#944924] flex items-center"
                >
                  <span className="material-symbols-outlined text-[13px]">close</span>
                </button>
              </div>
            )}

            {activeFilterCount > 0 && (
              <button 
                onClick={resetAllFilters}
                className="font-sans text-[10px] text-[#944924] uppercase tracking-widest underline shrink-0 ml-1 font-semibold"
              >
                Reset All
              </button>
            )}
          </div>

        </div>
      </section>

      {/* 3. Catalog Products Grid (First Section: 4 Cards) */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto pt-4 pb-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 md:gap-x-6 gap-y-7">
          {displayedProducts.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Editorial Visual Break Module (Craft Odyssey) */}
      <section className="w-full px-4 md:px-8 max-w-7xl mx-auto my-3">
        <div className="relative w-full bg-[#ebe8e3] rounded-none overflow-hidden p-6 md:p-10 flex flex-col justify-between shadow-sm min-h-[340px]">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA279oTlFCoYh2KKbn4kL-ifzfdWDxQzuhw9CO1kpqoiqCBfQHsRF1QLOaE7qCI0eyMcHlMeEN8sZtXD0pFTShZnEZjHdkN-Stqk8CbEL7o9x_4hfDrDQN3S2qToYElZkpyGPFtF7hiVCdwveLXm6n724gZUAZvw5_FeCnmnu7lYjwWreOGSddS9DfQWP01sBnsuejqR0ealX9qmG3pX6WrHQmbHHsu-RBxIbqimaQTTzdl2KRrd18f1g"
              alt="Craft Odyssey Desert Block Printing"
              className="w-full h-full object-cover opacity-35 mix-blend-multiply"
            />
          </div>
          
          <div className="relative z-10 flex items-center justify-between">
            <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#944924] font-semibold">
              Craft Odyssey
            </span>
            <span className="font-sans text-[10px] uppercase tracking-widest text-[#4b4640]">
              Issue 04
            </span>
          </div>

          <div className="relative z-10 flex flex-col my-auto py-4 max-w-xl">
            <span className="font-sans text-[11px] uppercase tracking-widest text-[#4b4640] mb-1">
              Behind The Loom
            </span>
            <h3 className="font-display text-[26px] md:text-[34px] text-[#1c1c19] tracking-tight mb-2">
              The 14-Day Cycle of Desert Block Printing
            </h3>
            <p className="font-sans text-[13px] text-[#4b4640] leading-relaxed line-clamp-3">
              In Dhamadka, fabric is washed repeatedly in flowing riverbeds, treated with harda seeds, and layered with teak relief blocks before sun-baking under Thar skies.
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between pt-2">
            <button 
              onClick={() => setActiveTab('journal')}
              className="inline-flex items-center gap-1 font-sans text-[11px] uppercase tracking-wider text-[#1c1c19] font-semibold hover:text-[#944924] transition-colors"
            >
              <span>Read Narrative</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
            <span className="font-sans text-[10px] text-[#4b4640]">6 min read</span>
          </div>
        </div>
      </section>

      {/* 5. Catalog Continuation Grid */}
      {displayedProducts.length > 4 && (
        <section className="px-4 md:px-8 max-w-7xl mx-auto pt-4 pb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 md:gap-x-6 gap-y-7">
            {displayedProducts.slice(4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 6. Progressive Pagination & Chapter Loader */}
      <section className="px-4 md:px-8 max-w-xs mx-auto pt-3 pb-8 flex flex-col items-center">
        <div className="w-full flex flex-col items-center gap-2 mb-4">
          <div className="flex justify-between w-full font-sans text-[11px] tracking-widest text-[#4b4640] uppercase">
            <span>Catalog Sequence</span>
            <span className="text-[#1c1c19] font-semibold">
              {displayedProducts.length} of {filtered.length} pieces
            </span>
          </div>
          
          {/* Progress Bar Track */}
          <div className="w-full h-1 bg-[#e5e2dd] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#1c1c19] rounded-full transition-all duration-500" 
              style={{ width: `${Math.min(100, Math.round((displayedProducts.length / filtered.length) * 100))}%` }}
            />
          </div>
        </div>

        {displayCount < filtered.length ? (
          <button 
            onClick={() => setDisplayCount(prev => Math.min(filtered.length, prev + 6))}
            className="w-full py-3.5 px-6 bg-[#1c1c19] text-white rounded-none flex items-center justify-center gap-2 transition-colors duration-200 hover:bg-[#944924] active:scale-[0.99] font-sans text-[12px] uppercase tracking-[0.16em] font-semibold"
          >
            <span>Load Next Chapter</span>
            <span className="material-symbols-outlined text-[16px]">expand_more</span>
          </button>
        ) : (
          <div className="py-2 text-[12px] font-sans text-[#7c766f] uppercase tracking-widest">
            Full Chapter Loaded
          </div>
        )}

        <span className="font-sans text-[11px] text-[#4b4640] tracking-wider mt-3 text-center">
          Handcrafted in small batches • Carbon neutral courier
        </span>
      </section>

    </div>
  );
};
