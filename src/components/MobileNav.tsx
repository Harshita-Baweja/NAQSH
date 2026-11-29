import React from 'react';
import { useAtelier } from '../context/AtelierContext';

export const MobileNav: React.FC = () => {
  const { activeTab, setActiveTab, cartItemCount, wishlistIds } = useAtelier();

  const navItems = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'collections', label: 'Collections', icon: 'grid_view' },
    { id: 'search', label: 'Search', icon: 'search' },
    { 
      id: 'wishlist', 
      label: 'Wishlist', 
      icon: 'favorite',
      badge: wishlistIds.length > 0 ? wishlistIds.length : null
    },
    { id: 'account', label: 'Account', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 pb-safe bg-[#fcf9f4]/95 backdrop-blur-xl border-t border-[#e5e2dd]/60 shadow-[0_-2px_12px_rgba(0,0,0,0.03)]">
      <div className="flex justify-around items-center h-16 px-1 max-w-lg mx-auto">
        {navItems.map(item => {
          const isActive = activeTab === item.id || (item.id === 'home' && activeTab === 'product');
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as any);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center min-w-[56px] h-12 gap-0.5 transition-colors relative ${
                isActive ? 'text-[#1c1c19] font-semibold' : 'text-[#4b4640] hover:text-[#1c1c19]'
              }`}
            >
              <span 
                className="material-symbols-outlined text-[20px]"
                style={isActive && item.id === 'wishlist' ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span className="font-sans text-[10px] tracking-wider uppercase">
                {item.label}
              </span>
              {item.badge && (
                <span className="absolute top-1 right-2.5 w-1.5 h-1.5 rounded-full bg-[#944924]"></span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
