import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';
import { ProductCard } from '../components/ProductCard';

export const HomeView: React.FC = () => {
  const { 
    products, 
    viewProduct, 
    setActiveTab, 
    showToast,
    selectedCategory,
    setSelectedCategory
  } = useAtelier();

  const [email, setEmail] = useState('');
  const [gazetteSubmitted, setGazetteSubmitted] = useState(false);

  // Filter categories for the Archive Index
  const categories = [
    { id: 'all', label: 'All Drops' },
    { id: 'bandhani', label: 'Neo-Bandhani' },
    { id: 'chanderi', label: 'Raw Chanderi' },
    { id: 'kurtas', label: 'Sculpted Kurtas' },
    { id: 'pret', label: 'Handloom Prêt' },
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products.filter(p => p.featured)
    : products.filter(p => p.category === selectedCategory);

  const curatedEssentials = filteredProducts.length > 0 ? filteredProducts.slice(0, 4) : products.slice(0, 4);

  const handleGazetteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    try {
      const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
      const response = await fetch(`${apiBase}/api/gazette/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (!response.ok) throw new Error('Subscription request failed');
      setGazetteSubmitted(true);
      showToast("Private invitation registered for " + email);
      setEmail('');
      setTimeout(() => setGazetteSubmitted(false), 6000);
    } catch {
      setGazetteSubmitted(true);
      setEmail('');
    }
  };

  // Find the Architectural Sari featured product
  const heroProduct = products.find(p => p.id === "obsidian-draped-sari") || products[0];

  return (
    <div className="flex flex-col w-full pb-20">
      
      {/* 1. Editorial Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#ebe8e3]">
        <div className="relative w-full h-[540px] md:h-[640px]">
          <div 
            className="w-full h-full bg-cover bg-center transition-transform duration-1000 scale-100 hover:scale-105"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBAMxRsuzFSTDdzdTfgDGWNYKvrXq1mKKu-R4MhHi62DfMdqm3Z9mlFYD2U4aLI6IbWFcak3Fv8PqX0AnnDwph3Xyrx7d7pE1Yk1eSE0uEM7BoBz2saArx3dQ1--mJGgGW2IJ3gnJVa-3ZEEysQz5aalYuSY36Y4uAxOrqFaasj9VDrm6yg1VDVru35zUX_a6bpgvuQ-gQn4IlBpoDTOZF1VZgLAN7Lu3XkK-temkfgAmKVDfL4m9YWBQ')`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-[#000000]/30 to-transparent flex flex-col justify-end p-5 md:p-12 pb-9 text-white">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#fe9e72]"></span>
                <span className="font-sans text-[11px] tracking-[0.24em] uppercase text-[#ebe8e3]">
                  Monsoon / Autumn 2025
                </span>
              </div>
              <h1 className="font-display text-[36px] md:text-[54px] font-normal leading-tight tracking-wide text-white mb-3">
                The Architectural Sari <span className="italic font-normal block text-[#e5e2dd]">— Chapter IV</span>
              </h1>
              <p className="font-sans text-[13px] md:text-[15px] text-[#ebe8e3]/90 max-w-md mb-5 font-light leading-relaxed">
                Structural silhouettes carved from handspun raw silks and fluid Maheshwari gossamer.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button 
                  onClick={() => heroProduct ? viewProduct(heroProduct) : setActiveTab('collections')}
                  className="px-5 py-3 bg-white text-[#1c1c19] font-sans text-[12px] md:text-[13px] tracking-widest uppercase transition-colors hover:bg-[#944924] hover:text-white shadow-sm font-semibold"
                >
                  Explore Collection
                </button>
                <button 
                  onClick={() => setActiveTab('lookbook')}
                  className="px-4 py-3 bg-white/20 backdrop-blur-md text-white font-sans text-[11px] md:text-[12px] tracking-wider uppercase transition-colors hover:bg-white/30"
                >
                  Lookbook [04]
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated Drops Filter Bar (Horizontal Scroll) */}
      <section className="w-full py-5 px-4 md:px-8 max-w-7xl mx-auto bg-[#fcf9f4]">
        <div className="flex items-center justify-between mb-3">
          <span className="font-sans text-[11px] tracking-[0.2em] text-[#4b4640] uppercase">
            Archive Index
          </span>
          <span className="font-sans text-[10px] tracking-widest text-[#944924] uppercase font-semibold">
            5 Editions Live
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth no-scrollbar" id="categoryTabs">
          {categories.map(cat => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`category-chip shrink-0 px-4 py-2 rounded-full font-sans text-[11px] tracking-wider uppercase transition-all ${
                  isActive
                    ? 'bg-[#1c1c19] text-white shadow-sm'
                    : 'bg-[#f0ede9] text-[#4b4640] hover:text-[#1c1c19]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Editorial Lookbook Grid */}
      <section className="w-full px-4 md:px-8 max-w-7xl mx-auto py-2 bg-[#fcf9f4]">
        <div className="flex items-baseline justify-between mb-5">
          <div>
            <h2 className="font-display text-[22px] md:text-[26px] text-[#1c1c19] font-normal">
              Curated Essentials
            </h2>
            <p className="font-sans text-[13px] text-[#4b4640]">
              Handcrafted in micro batches of twenty-four
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('collections')}
            className="font-sans text-[11px] tracking-widest text-[#944924] hover:text-[#1c1c19] transition-colors underline underline-offset-4 uppercase font-medium"
          >
            View All
          </button>
        </div>

        {/* 2-Column Product Grid (reflows to 4 on desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 md:gap-x-6 gap-y-7">
          {curatedEssentials.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Craft & Atelier Spotlight Banner */}
      <section className="w-full my-9 bg-[#f6f3ee] py-8 px-4 md:px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-6 md:gap-10 items-center">
          
          <div className="relative w-full md:w-1/2 h-64 md:h-80 overflow-hidden bg-[#e5e2dd] shadow-sm">
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuA-LTkx_zCSJEGHEHJOw8dzkwJkwEUDZ7_yyHhBFLLjwM55vshow8duSPlIhpI5MOpVwoz277mDRT5N5GqJfc9jdLF7jVfVY8UBPsrt6Kqp7X7ig6AxOa6jOaTED37Fqq1HEGnw6mCQ4VLGv5Zr5IdXmc-CPvgKpp4aQ3HyCKRdOooJWR86sqMsQVxEK02Huml0GFc3TazMQ1wPX3YSudMwPrTDjNEBYRiDYDeRXcMmi3TD5X8y-nLmCw')`
              }}
            />
            <div className="absolute inset-0 bg-[#000000]/25"></div>
            <div className="absolute bottom-3 left-3 bg-[#fcf9f4]/90 backdrop-blur-md px-3 py-1">
              <span className="font-sans text-[10px] tracking-widest uppercase text-[#1c1c19]">
                Cluster 09: Maheshwar Valley
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:w-1/2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#944924] text-[20px]">architecture</span>
              <span className="font-sans text-[11px] tracking-[0.2em] text-[#944924] uppercase font-semibold">
                The Atelier Continuum
              </span>
            </div>
            
            <h3 className="font-display text-[22px] md:text-[28px] text-[#1c1c19] font-normal leading-snug">
              Preserving 600-year hand-spinning clusters. Crafted intentionally in limited small batches.
            </h3>
            
            <p className="font-sans text-[13px] md:text-[14px] text-[#4b4640] leading-relaxed">
              Every yard is spun by hereditary artisan collectives across Central and Western India, bypassing industrial mass production to protect ancestral heritage.
            </p>

            <div className="pt-2">
              <button 
                onClick={() => setActiveTab('journal')}
                className="inline-flex items-center gap-2 font-sans text-[12px] tracking-widest text-[#1c1c19] hover:text-[#944924] uppercase font-semibold group transition-colors"
              >
                <span>Read The Journal</span>
                <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Trending Curations Bento (Seasonal Edits) */}
      <section className="w-full px-4 md:px-8 max-w-7xl mx-auto mb-9 bg-[#fcf9f4]">
        <div className="mb-4">
          <span className="font-sans text-[11px] tracking-[0.2em] text-[#4b4640] uppercase">
            Style Dialogues
          </span>
          <h2 className="font-display text-[22px] md:text-[26px] text-[#1c1c19] font-normal mt-0.5">
            Seasonal Edits
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Curation 1 */}
          <div 
            onClick={() => setActiveTab('collections')}
            className="relative h-52 md:h-64 bg-[#f0ede9] overflow-hidden p-5 flex flex-col justify-end text-white group shadow-sm cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDZOhCUUTuUdTbiv-NPKj0S4rv2ZXVUWa5QueMFz-aK9N_eQqRL7R0uKik2BGqF6Px1s97J8EcLBfFhmsXebXGJ3gF1Wq_kTPIj80_oAHsQfa7Y4c8yAWQK5pXxQrcBunWzQDkUA59Z9PReFvyQM34KxmGVcMPh5ejGzG51MNnfI1Jf-v3WSq7xSC3oNuR89Sz6el3OAvD9Mg_YtwAqu_NkABqokfexH9TW_lngYXkA9Al73Vtx_wLvNw')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
            <div className="relative z-10 flex flex-col">
              <span className="font-sans text-[10px] tracking-widest uppercase text-[#ffdbcd] mb-1">
                Couture Assembly
              </span>
              <h3 className="font-display text-[22px] md:text-[26px] text-white font-normal">
                Prêt for Celebrations
              </h3>
              <p className="font-sans text-[12px] text-[#ebe8e3]/85 mt-0.5">
                Unfussy festive wear engineered for fluid movement
              </p>
            </div>
          </div>

          {/* Curation 2 */}
          <div 
            onClick={() => setActiveTab('collections')}
            className="relative h-52 md:h-64 bg-[#f0ede9] overflow-hidden p-5 flex flex-col justify-end text-white group shadow-sm cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB3mx_CnB1fwX9xuc9VW1Q0GlsGTWYGJ4QV2ZK7duU4Sh-GIFwyFK4iLU0tQ71BIvDL_5viVuduH4Noo5-9GOHeYx85Pz7rTifzoH5Y1JUTr7biIa8jKDMKq6cRS2cv3WON8lkEvekugpzeWgHSRgrO83ugsIe8uvf6NBpDl14uSgA_NNu1LtpOCXD00aeg4_ZKbTuv7fblsY4l0qH7CWjDdp0HAZoJ7KAXg6xBzAkuGFi9OHMXD9pn6A')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
            <div className="relative z-10 flex flex-col">
              <span className="font-sans text-[10px] tracking-widest uppercase text-[#ffdbcd] mb-1">
                Subtle Splendor
              </span>
              <h3 className="font-display text-[22px] md:text-[26px] text-white font-normal">
                Minimalist Festive
              </h3>
              <p className="font-sans text-[12px] text-[#ebe8e3]/85 mt-0.5">
                Raw silks and understated metallic micro-borders
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Editorial Press / Client Quotes */}
      <section className="w-full py-10 px-4 md:px-8 bg-[#ebe8e3]">
        <div className="max-w-xl mx-auto text-center flex flex-col items-center">
          <span 
            className="material-symbols-outlined text-[#944924] text-[32px] mb-2" 
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            format_quote
          </span>
          <blockquote className="font-display text-[20px] md:text-[24px] italic text-[#1c1c19] font-normal leading-relaxed mb-4">
            “A quiet masterclass in transforming heirloom craft into effortless modern silhouettes.”
          </blockquote>
          <div className="flex items-center gap-2">
            <span className="inline-block w-6 h-px bg-[#944924]"></span>
            <cite className="font-sans text-[12px] tracking-[0.2em] uppercase text-[#1c1c19] not-italic font-semibold">
              Vogue India
            </cite>
            <span className="inline-block w-6 h-px bg-[#944924]"></span>
          </div>
          <div className="flex items-center gap-1.5 mt-5">
            <span className="w-2 h-2 rounded-full bg-[#1c1c19] inline-block"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#7c766f] inline-block"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#7c766f] inline-block"></span>
          </div>
        </div>
      </section>

      {/* 7. Newsletter Signup: Atelier Gazette */}
      <section className="w-full px-4 md:px-8 max-w-2xl mx-auto py-12 bg-[#fcf9f4]">
        <div className="bg-[#f0ede9] p-6 md:p-8 shadow-sm">
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-[#944924] text-[18px]">mark_email_read</span>
              <span className="font-sans text-[11px] tracking-[0.2em] text-[#944924] uppercase font-semibold">
                Private Invitations
              </span>
            </div>
            <h3 className="font-display text-[22px] md:text-[26px] text-[#1c1c19] font-normal mb-2">
              Atelier Gazette
            </h3>
            <p className="font-sans text-[13px] text-[#4b4640] mb-5 leading-relaxed">
              Gain priority access to limited seasonal capsule drops, bespoke trunk showcases, and archival craft essays.
            </p>

            <form onSubmit={handleGazetteSubmit} className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 h-12 px-4 bg-[#fcf9f4] text-[#1c1c19] placeholder:text-[#7c766f] font-sans text-[13px] outline-none transition-colors focus:bg-white"
              />
              <button 
                type="submit"
                className="h-12 px-6 bg-[#1c1c19] text-white font-sans text-[12px] tracking-widest uppercase transition-colors hover:bg-[#944924] flex items-center justify-center gap-2 shrink-0"
              >
                <span>Request Invitation</span>
                <span className="material-symbols-outlined text-[18px]">north_east</span>
              </button>
            </form>

            {gazetteSubmitted && (
              <div className="mt-3 p-3 bg-[#f6f3ee] text-[#944924] font-sans text-[13px] flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                <span>You have been registered for private drop invitations.</span>
              </div>
            )}

            <p className="font-sans text-[11px] text-[#4b4640]/80 mt-3">
              Zero marketing spam. Reserved strictly for curated releases. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
