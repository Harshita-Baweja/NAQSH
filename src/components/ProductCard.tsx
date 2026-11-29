import React from 'react';
import { Product } from '../types';
import { useAtelier } from '../context/AtelierContext';

interface ProductCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
  showBadge?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, showBadge = true }) => {
  const { toggleWishlist, isWishlisted, viewProduct, addToCart } = useAtelier();
  const wishlisted = isWishlisted(product.id);

  const handleClick = () => {
    if (onSelect) {
      onSelect(product);
    } else {
      viewProduct(product);
    }
  };

  return (
    <article className="flex flex-col group cursor-pointer" onClick={handleClick}>
      <div className="relative w-full aspect-[3/4] bg-[#f0ede9] overflow-hidden rounded-none mb-2 shadow-sm">
        <img
          src={product.images[0]}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Provenance Origin Badge */}
        {showBadge && (
          <div className="absolute top-2 left-2 bg-[#f6f3ee]/90 backdrop-blur-sm px-2 py-0.5 shadow-sm">
            <span className="font-sans text-[9px] tracking-wider text-[#944924] uppercase font-semibold">
              {product.craft}
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          aria-label={`Save ${product.title} to wishlist`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[#f6f3ee]/85 backdrop-blur-sm flex items-center justify-center text-[#1c1c19] hover:text-[#944924] transition-all active:scale-90"
        >
          <span 
            className="material-symbols-outlined text-[18px]"
            style={wishlisted ? { fontVariationSettings: "'FILL' 1", color: '#944924' } : {}}
          >
            favorite
          </span>
        </button>

        {/* Quick Size / Quick Bag Overlay (Desktop/Hover) */}
        <div className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-end gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, product.colors[0]?.name, 'S');
            }}
            className="px-2.5 py-1 bg-[#fcf9f4] text-[#1c1c19] font-sans text-[10px] tracking-wider uppercase shadow-sm hover:bg-[#944924] hover:text-white transition-colors"
          >
            Quick Bag
          </button>
        </div>
      </div>

      {/* Meta Text */}
      <div className="pt-1 flex flex-col">
        <div className="flex justify-between items-baseline mb-0.5">
          <span className="font-sans text-[10px] tracking-widest text-[#4b4640] uppercase">
            {product.craftLabel || `Sizes ${product.sizes.slice(0, 2).join(' – ')}`}
          </span>
          {product.isNew && (
            <span className="font-sans text-[9px] tracking-wider uppercase text-[#944924] font-semibold">
              New
            </span>
          )}
          {product.isRare && (
            <span className="font-sans text-[9px] tracking-wider uppercase text-[#944924] font-semibold">
              Rare
            </span>
          )}
          {product.isLowStock && (
            <span className="font-sans text-[9px] tracking-wider uppercase text-[#4b4640]">
              Low Stock
            </span>
          )}
        </div>

        <h3 className="font-sans text-[15px] leading-snug text-[#1c1c19] font-medium truncate mt-0.5 group-hover:text-[#944924] transition-colors">
          {product.title}
        </h3>

        <div className="flex items-center justify-between mt-1">
          <span className="font-sans text-[15px] text-[#1c1c19] tabular-nums font-semibold">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="font-sans text-[11px] text-[#4b4640]">
            {product.edition}
          </span>
        </div>
      </div>
    </article>
  );
};
