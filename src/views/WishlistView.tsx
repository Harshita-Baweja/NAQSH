import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';
import { ProductCard } from '../components/ProductCard';

export const WishlistView: React.FC = () => {
  const { wishlistIds, products, setActiveTab } = useAtelier();
  const wishlistedProducts = products.filter(p => wishlistIds.includes(p.id));

  return (
    <div className="flex flex-col w-full pb-24 max-w-7xl mx-auto px-4 md:px-8 pt-6">
      <div className="flex items-baseline justify-between mb-4 border-b border-[#e5e2dd] pb-4">
        <div>
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#944924] font-semibold">
            Private Archive
          </span>
          <h1 className="font-display text-[28px] md:text-[36px] text-[#1c1c19] mt-1">
            Curated Wishlist
          </h1>
        </div>
        <span className="font-sans text-[12px] text-[#4b4640] uppercase tracking-wider font-semibold">
          [{wishlistedProducts.length} Pieces Reserved]
        </span>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="py-16 text-center bg-[#ffffff] border border-[#e5e2dd] p-8 max-w-md mx-auto my-6">
          <span className="material-symbols-outlined text-[40px] text-[#7c766f] mb-2">favorite_border</span>
          <h2 className="font-display text-[22px] text-[#1c1c19] mb-1">Your wishlist is empty</h2>
          <p className="font-sans text-[13px] text-[#4b4640] mb-5">
            Save exquisite handcrafted sarees, kurtas, and heirloom brass jewelry as you explore.
          </p>
          <button
            onClick={() => setActiveTab('collections')}
            className="px-6 py-3 bg-[#1c1c19] text-white font-sans text-[11px] uppercase tracking-widest hover:bg-[#944924]"
          >
            Explore Collections
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 md:gap-x-6 gap-y-7">
          {wishlistedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
