import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';
import { Product } from '../types';

export const ProductDetailView: React.FC = () => {
  const { 
    selectedProduct, 
    products, 
    addToCart, 
    toggleWishlist, 
    isWishlisted, 
    setActiveTab, 
    viewProduct,
    showToast
  } = useAtelier();

  // If no product selected, use the iconic Obsidian Sculpted Chanderi Angrakha from Stitch screen 2
  const product: Product = selectedProduct || products[0] || {
    id: "obsidian-sculpted-chanderi-angrakha",
    title: "The Obsidian Sculpted Chanderi Angrakha",
    category: "kurtas",
    categoryLabel: "Sculpted Kurtas",
    craft: "Chanderi",
    craftLabel: "Zardozi Accent",
    price: 24500,
    edition: "Drop 04 // Monsoon Pret",
    origin: "Chanderi, MP",
    weaveCode: "MP-CHD-2024-918",
    rating: 4.9,
    reviewCount: 34,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBIqWvf-W5n2jrznP6GO3fdUCFMJcG3WXPGbcgL4Jqqg3hvF5uM2B5wQRIHIHnHS8-rmgJAxEgJZnX7ErsVhk58Yl_Lnegjd83Ga_Of8YtS8I1c5U1d96UluoHWrvzsvbkuSi4mVTEwgPlaDvqVfZrrGYqaXHxW6ULYU8djN51diqfFwuaEgVeyMKAth6pFgtQ7y1_2288m1XHnpj93mSUVtt_9dlvgwFoEx7EtGupPCXHcltkj9H5oGg"
    ],
    colors: [
      { name: "Obsidian Noir", hex: "#1c1c19" },
      { name: "Kora Raw Ivory", hex: "#f6f3ee" },
      { name: "Terracotta Dust", hex: "#fe9e72" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Bespoke"],
    description: "An architectural adaptation of the Mughal Angrakha in sheer handspun Chanderi silk.",
    provenance: {
      title: "Craft Provenance & Weave",
      text: "Woven in the ancient artisan cluster of Chanderi, Madhya Pradesh. Handcrafted using certified 70/30 Mulberry silk warp and unbleached organic cotton weft, finished with refined micro-dobby patterns.",
      certifiedCraft: "Government Certified GI Craft",
      authCode: "Authenticated Weave Code: MP-CHD-2024-918"
    },
    designNotes: {
      title: "Design & Silhouette Notes",
      text: "An architectural adaptation of the Mughal Angrakha. Featuring a sharp bias-cut crossover panel, structured high-rise shoulder lines, hand-chiseled raw brass interior toggles, and lined in featherweight organic mulmul for year-round breathability."
    },
    careInstructions: {
      title: "Garment Care & Longevity",
      text: "Preserve this heirloom piece via delicate chemical-free dry clean only. Steam iron at low silk temperatures. Always store flat inside the unbleached organic cotton dust bag included with your atelier package."
    },
    stock: 14
  };

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "Obsidian Noir");
  const [selectedSize, setSelectedSize] = useState("S");
  const [openAccordion, setOpenAccordion] = useState<'provenance' | 'silhouette' | 'care' | null>('provenance');
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [bespokeNotes, setBespokeNotes] = useState('');

  const wishlisted = isWishlisted(product.id);

  // Cross-sell pieces (Complete the look)
  const completeTheLookPieces = products.filter(p => p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    addToCart(product, selectedColor, selectedSize, selectedSize === 'Bespoke' ? bespokeNotes : undefined);
  };

  return (
    <div className="flex flex-col w-full pb-36 max-w-4xl mx-auto">
      
      {/* 1. Multi-Angle Hero Image Carousel */}
      <section className="relative w-full overflow-hidden bg-[#ebe8e3]">
        <div className="w-full relative aspect-[3/4] md:aspect-[4/5] bg-[#f0ede9]">
          <img 
            src={product.images[activeImageIndex] || product.images[0]} 
            alt={product.title}
            className="w-full h-full object-cover transition-all duration-500"
          />

          {/* Origin Pill Badge */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 bg-[#f6f3ee]/90 backdrop-blur-md rounded-full shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#944924]"></span>
            <span className="font-sans text-[11px] uppercase tracking-wider text-[#4b4640]">
              Origin: {product.origin}
            </span>
          </div>

          {/* Carousel Pagination Dots / Thumbnails */}
          {product.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1 bg-[#fcf9f4]/80 backdrop-blur-md rounded-full shadow-sm">
              {product.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`transition-all duration-300 rounded-full h-1 ${
                    activeImageIndex === idx ? 'w-5 bg-[#1c1c19]' : 'w-1.5 bg-[#cdc5bd]'
                  }`}
                  aria-label={`View image angle ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Thumbnail Strip (Desktop) */}
        {product.images.length > 1 && (
          <div className="hidden md:flex gap-2 p-3 bg-[#fcf9f4] border-b border-[#e5e2dd]">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImageIndex(i)}
                className={`w-16 h-20 overflow-hidden border ${activeImageIndex === i ? 'border-[#1c1c19]' : 'border-transparent opacity-70'}`}
              >
                <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 2. Title, Edition & Valuation */}
      <section className="px-4 md:px-8 pt-6 flex flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="font-sans text-[11px] uppercase tracking-widest text-[#944924] font-semibold">
            {product.edition}
          </span>
          <div className="flex items-center gap-1 bg-[#f6f3ee] px-2 py-0.5 rounded-full">
            <span 
              className="material-symbols-outlined text-[#944924] text-[14px]" 
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="font-sans text-[11px] text-[#1c1c19] font-medium">
              {product.rating || 4.9}
            </span>
            <span className="font-sans text-[11px] text-[#4b4640]">
              ({product.reviewCount || 34})
            </span>
          </div>
        </div>

        <h1 className="font-display text-[28px] md:text-[36px] text-[#1c1c19] mt-2 font-normal leading-tight">
          {product.title}
        </h1>

        <div className="flex items-baseline gap-2.5 mt-3">
          <span className="font-display text-[22px] md:text-[26px] text-[#1c1c19] font-medium">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="font-sans text-[13px] text-[#4b4640]">
            Inclusive of all duties and taxes
          </span>
        </div>

        {/* GI Certification Callout Banner */}
        <div className="mt-4 p-3.5 bg-[#f6f3ee] rounded-none border border-[#e5e2dd] flex items-center gap-3">
          <span className="material-symbols-outlined text-[#944924] text-[22px] shrink-0">verified</span>
          <p className="font-sans text-[13px] text-[#4b4640] leading-snug">
            {product.provenance?.certifiedCraft || 'Certified GI Handloom Weave'}. Master artisan hand-finished in {product.origin}.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="h-2 bg-[#f6f3ee] my-6 w-full"></div>

      {/* 3. Weave Tone (Color Swatches) & Proportion (Sizes) */}
      <section className="px-4 md:px-8 flex flex-col gap-6">
        
        {/* Weave Tone */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="font-sans text-[11px] text-[#1c1c19] uppercase tracking-wider font-semibold">
              Weave Tone
            </span>
            <span className="font-sans text-[13px] text-[#4b4640]">
              {selectedColor}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {product.colors.map(col => {
              const isSelected = selectedColor === col.name;
              return (
                <button
                  key={col.name}
                  onClick={() => {
                    setSelectedColor(col.name);
                    showToast(`Weave tone set to ${col.name}`);
                  }}
                  aria-label={col.name}
                  className={`relative p-0.5 rounded-full transition-all duration-200 ${
                    isSelected ? 'ring-2 ring-[#1c1c19]' : 'ring-1 ring-[#cdc5bd]'
                  }`}
                >
                  <div 
                    className="w-8 h-8 rounded-full shadow-inner border border-black/10" 
                    style={{ backgroundColor: col.hex }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Select Proportion (Size) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="font-sans text-[11px] text-[#1c1c19] uppercase tracking-wider font-semibold">
              Select Proportion
            </span>
            <button 
              onClick={() => setSizeModalOpen(true)}
              className="font-sans text-[11px] text-[#944924] uppercase tracking-wider underline underline-offset-4 flex items-center gap-1 font-semibold"
            >
              <span className="material-symbols-outlined text-[14px]">straighten</span>
              Measurement Guide
            </button>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {product.sizes.map(size => {
              const isSelected = selectedSize === size;
              const isBespoke = size === 'Bespoke';
              return (
                <button
                  key={size}
                  onClick={() => {
                    setSelectedSize(size);
                    showToast(`Proportion set to ${size}`);
                  }}
                  className={`py-3 px-2 font-sans text-[11px] uppercase tracking-wider text-center transition-colors ${
                    isSelected
                      ? 'bg-[#1c1c19] text-white shadow-sm font-semibold'
                      : 'bg-[#f6f3ee] text-[#1c1c19] hover:bg-[#ebe8e3]'
                  } ${isBespoke ? 'flex items-center justify-center gap-1' : ''}`}
                >
                  <span>{size}</span>
                  {isBespoke && (
                    <span className="material-symbols-outlined text-[14px]">auto_fix_high</span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedSize === 'Bespoke' && (
            <div className="mt-3 p-3 bg-[#f6f3ee] border border-[#e5e2dd]">
              <label className="block font-sans text-[11px] uppercase tracking-wider text-[#4b4640] mb-1 font-semibold">
                Bespoke Tailoring Instructions:
              </label>
              <input 
                type="text"
                value={bespokeNotes}
                onChange={(e) => setBespokeNotes(e.target.value)}
                placeholder="e.g. Chest 36, Shoulder 15, Sleeve 23, Height 5'8''"
                className="w-full p-2 bg-[#fcf9f4] border border-[#d8d0c5] text-[13px] font-sans outline-none focus:border-[#1c1c19]"
              />
            </div>
          )}

          <div className="flex items-center gap-2 mt-3 text-[#4b4640]">
            <span className="material-symbols-outlined text-[16px]">accessibility_new</span>
            <span className="font-sans text-[13px]">Model is 5'9" (175 cm) wearing size S</span>
          </div>
        </div>

      </section>

      {/* Divider */}
      <div className="h-2 bg-[#f6f3ee] my-6 w-full"></div>

      {/* 4. Craft Provenance, Design Notes & Garment Care (Accordions) */}
      <section className="px-4 md:px-8 flex flex-col gap-3">
        
        {/* Accordion 1: Craft Provenance & Weave */}
        <div className="bg-[#f6f3ee] overflow-hidden transition-all duration-300 border border-[#e5e2dd]/50">
          <button 
            onClick={() => setOpenAccordion(openAccordion === 'provenance' ? null : 'provenance')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <span className="font-display text-[20px] text-[#1c1c19]">
              Craft Provenance &amp; Weave
            </span>
            <span className={`material-symbols-outlined text-[#4b4640] transition-transform duration-300 ${openAccordion === 'provenance' ? 'rotate-180' : ''}`}>
              expand_more
            </span>
          </button>
          {openAccordion === 'provenance' && (
            <div className="px-4 pb-4 flex flex-col gap-2.5">
              <p className="font-sans text-[14px] text-[#4b4640] leading-relaxed">
                {product.provenance?.text}
              </p>
              <div className="p-3 bg-[#fcf9f4] flex items-center gap-3 border border-[#e5e2dd]">
                <span className="material-symbols-outlined text-[#944924] text-[22px]">workspace_premium</span>
                <div>
                  <div className="font-sans text-[11px] uppercase text-[#1c1c19] font-semibold">
                    {product.provenance?.certifiedCraft || 'Government Certified GI Craft'}
                  </div>
                  <div className="font-sans text-[12px] text-[#4b4640]">
                    {product.provenance?.authCode || `Authenticated Weave Code: ${product.weaveCode}`}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Accordion 2: Design & Silhouette Notes */}
        <div className="bg-[#f6f3ee] overflow-hidden transition-all duration-300 border border-[#e5e2dd]/50">
          <button 
            onClick={() => setOpenAccordion(openAccordion === 'silhouette' ? null : 'silhouette')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <span className="font-display text-[20px] text-[#1c1c19]">
              Design &amp; Silhouette Notes
            </span>
            <span className={`material-symbols-outlined text-[#4b4640] transition-transform duration-300 ${openAccordion === 'silhouette' ? 'rotate-180' : ''}`}>
              expand_more
            </span>
          </button>
          {openAccordion === 'silhouette' && (
            <div className="px-4 pb-4 flex flex-col gap-2">
              <p className="font-sans text-[14px] text-[#4b4640] leading-relaxed">
                {product.designNotes?.text}
              </p>
            </div>
          )}
        </div>

        {/* Accordion 3: Garment Care & Longevity */}
        <div className="bg-[#f6f3ee] overflow-hidden transition-all duration-300 border border-[#e5e2dd]/50">
          <button 
            onClick={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <span className="font-display text-[20px] text-[#1c1c19]">
              Garment Care &amp; Longevity
            </span>
            <span className={`material-symbols-outlined text-[#4b4640] transition-transform duration-300 ${openAccordion === 'care' ? 'rotate-180' : ''}`}>
              expand_more
            </span>
          </button>
          {openAccordion === 'care' && (
            <div className="px-4 pb-4 flex flex-col gap-2">
              <p className="font-sans text-[14px] text-[#4b4640] leading-relaxed">
                {product.careInstructions?.text}
              </p>
            </div>
          )}
        </div>

      </section>

      {/* Divider */}
      <div className="h-2 bg-[#f6f3ee] my-6 w-full"></div>

      {/* 5. Complete The Look (Curated Editorial Cross-Sells) */}
      <section className="flex flex-col w-full">
        <div className="px-4 md:px-8 flex items-center justify-between mb-4">
          <div>
            <span className="font-sans text-[11px] uppercase tracking-wider text-[#944924] font-semibold">
              Curated Editorial
            </span>
            <h2 className="font-display text-[20px] md:text-[24px] text-[#1c1c19]">
              Complete the Look
            </h2>
          </div>
          <span className="font-sans text-[11px] text-[#4b4640]">
            {completeTheLookPieces.length} Pieces
          </span>
        </div>

        <div className="flex gap-4 overflow-x-auto px-4 md:px-8 pb-2 no-scrollbar">
          {completeTheLookPieces.map(piece => (
            <div 
              key={piece.id}
              onClick={() => viewProduct(piece)}
              className="w-48 shrink-0 flex flex-col group cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#f0ede9] relative shadow-sm">
                <img 
                  src={piece.images[0]} 
                  alt={piece.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(piece, piece.colors[0]?.name, 'S');
                  }}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#fcf9f4]/90 backdrop-blur-md flex items-center justify-center text-[#1c1c19] hover:bg-[#944924] hover:text-white transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">add</span>
                </button>
              </div>
              <div className="mt-2.5">
                <h3 className="font-sans text-[14px] text-[#1c1c19] truncate group-hover:text-[#944924] transition-colors">
                  {piece.title}
                </h3>
                <p className="font-sans text-[12px] text-[#4b4640] font-semibold mt-0.5">
                  ₹{piece.price.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="h-2 bg-[#f6f3ee] my-6 w-full"></div>

      {/* 6. Patron Reflections (Verified Reviews) */}
      <section className="px-4 md:px-8 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-[20px] md:text-[24px] text-[#1c1c19]">
            Patron Reflections
          </h2>
          <span className="font-sans text-[11px] text-[#944924] uppercase tracking-wider font-semibold">
            Read All ({product.reviewCount || 34})
          </span>
        </div>

        <div className="p-4 md:p-6 bg-[#f6f3ee] border border-[#e5e2dd] flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#e5e2dd] flex items-center justify-center font-sans text-[11px] font-semibold text-[#1c1c19]">
                AK
              </div>
              <div>
                <span className="font-sans text-[13px] font-semibold text-[#1c1c19] block">
                  Ananya Krishnamurthy
                </span>
                <span className="font-sans text-[11px] text-[#944924] flex items-center gap-1 font-semibold">
                  <span className="material-symbols-outlined text-[12px]">verified</span> Verified Atelier Patron
                </span>
              </div>
            </div>

            <div className="flex text-[#944924] text-[12px]">
              {[1, 2, 3, 4, 5].map(s => (
                <span key={s} className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              ))}
            </div>
          </div>

          <p className="font-sans text-[14px] text-[#4b4640] italic leading-relaxed">
            "The sculptural drape is breathtaking in person. You feel the weight of authentic Chanderi weaving yet it floats effortlessly. The concealed brass accents give it an unmistakably modern silhouette."
          </p>

          <div className="text-[11px] font-sans text-[#7c766f] uppercase tracking-wider">
            Ordered Bespoke Fit · Delivered in Delhi NCR
          </div>
        </div>
      </section>

      {/* 7. Fixed Bottom Sticky Action Deck */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#fcf9f4]/95 backdrop-blur-xl pb-safe border-t border-[#e5e2dd] shadow-[0_-8px_24px_rgba(0,0,0,0.06)]">
        <div className="max-w-4xl mx-auto px-4 md:px-8 pt-3 pb-3 flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <button 
              aria-label="Save to Wishlist" 
              onClick={() => toggleWishlist(product.id)}
              className="w-12 h-12 shrink-0 bg-[#f6f3ee] flex items-center justify-center text-[#1c1c19] active:scale-95 transition-all hover:bg-[#ebe8e3]"
            >
              <span 
                className="material-symbols-outlined text-[22px]"
                style={wishlisted ? { fontVariationSettings: "'FILL' 1", color: '#944924' } : {}}
              >
                {wishlisted ? 'favorite' : 'favorite_border'}
              </span>
            </button>

            <button 
              onClick={handleAdd}
              className="flex-1 h-12 bg-[#1c1c19] text-white font-sans text-[12px] md:text-[13px] tracking-wider uppercase flex items-center justify-center gap-2 active:bg-[#944924] hover:bg-[#944924] transition-colors font-semibold"
            >
              <span className="material-symbols-outlined text-[18px]">lock</span>
              <span>Add to Atelier Bag — ₹{product.price.toLocaleString('en-IN')}</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[#4b4640]">
            <span className="material-symbols-outlined text-[#944924] text-[14px]">local_shipping</span>
            <span className="font-sans text-[12px]">
              Dispatches in 3–4 working days · Free insured domestic courier
            </span>
          </div>
        </div>
      </div>

      {/* Sizing Modal */}
      {sizeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-[#fcf9f4] p-6 max-w-lg w-full border border-[#e5e2dd] shadow-2xl relative">
            <div className="flex justify-between items-center pb-3 border-b border-[#e5e2dd]">
              <h3 className="font-display text-[22px] text-[#1c1c19]">Atelier Sizing Architecture</h3>
              <button onClick={() => setSizeModalOpen(false)} className="text-[#1c1c19]">
                <span className="material-symbols-outlined text-[24px]">close</span>
              </button>
            </div>
            
            <p className="font-sans text-[13px] text-[#4b4640] my-3">
              All silhouettes are constructed according to traditional imperial court tailors, calibrated with fluid modern ease.
            </p>

            <table className="w-full text-left font-sans text-[12px] border-collapse my-3">
              <thead>
                <tr className="border-b border-[#e5e2dd] text-[#7c766f]">
                  <th className="py-2">Size</th>
                  <th className="py-2">Bust (in)</th>
                  <th className="py-2">Waist (in)</th>
                  <th className="py-2">Hip (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebe8e3]">
                <tr><td className="py-2 font-semibold">XS</td><td>32 - 34</td><td>25 - 26</td><td>35 - 36</td></tr>
                <tr><td className="py-2 font-semibold">S</td><td>34 - 36</td><td>27 - 28</td><td>37 - 38</td></tr>
                <tr><td className="py-2 font-semibold">M</td><td>36 - 38</td><td>29 - 30</td><td>39 - 40</td></tr>
                <tr><td className="py-2 font-semibold">L</td><td>38 - 40</td><td>31 - 32</td><td>41 - 42</td></tr>
                <tr><td className="py-2 font-semibold">XL</td><td>40 - 43</td><td>33 - 35</td><td>43 - 45</td></tr>
                <tr><td className="py-2 font-semibold text-[#944924]">Bespoke</td><td colSpan={3}>Custom calibrated at no additional surcharge</td></tr>
              </tbody>
            </table>

            <button 
              onClick={() => setSizeModalOpen(false)}
              className="w-full mt-3 py-3 bg-[#1c1c19] text-white font-sans text-[12px] uppercase tracking-widest hover:bg-[#944924]"
            >
              Confirm Measurement
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
