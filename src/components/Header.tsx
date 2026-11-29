import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';

export const Header: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    cartItemCount, 
    wishlistIds, 
    user, 
    signInWithGoogle, 
    logOut 
  } = useAtelier();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-[#fcf9f4]/90 backdrop-blur-xl border-b border-[#e5e2dd]/60 shadow-[0_1px_8px_rgba(0,0,0,0.03)] pt-safe">
        <div className="h-16 px-4 md:px-8 max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left: Menu trigger & Branding */}
          <div className="flex items-center gap-3">
            <button 
              aria-label="Menu" 
              onClick={() => setDrawerOpen(true)}
              className="w-11 h-11 flex items-center justify-center text-[#1c1c19] hover:text-[#944924] transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">menu</span>
            </button>
            
            <button 
              onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex flex-col text-left group"
            >
              <span className="font-display text-[22px] md:text-[24px] tracking-[0.24em] uppercase text-[#1c1c19] font-normal leading-none">
                NAQSH
              </span>
              <span className="font-sans text-[8px] md:text-[9px] tracking-[0.28em] text-[#4b4640] uppercase mt-0.5 group-hover:text-[#944924] transition-colors">
                Tradition, Redefined
              </span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <button 
              onClick={() => { setActiveTab('home'); }} 
              className={`font-sans text-[12px] uppercase tracking-[0.18em] transition-colors ${activeTab === 'home' ? 'text-[#1c1c19] font-semibold border-b border-[#1c1c19]' : 'text-[#4b4640] hover:text-[#1c1c19]'}`}
            >
              Home
            </button>
            <button 
              onClick={() => { setActiveTab('collections'); }} 
              className={`font-sans text-[12px] uppercase tracking-[0.18em] transition-colors ${activeTab === 'collections' ? 'text-[#1c1c19] font-semibold border-b border-[#1c1c19]' : 'text-[#4b4640] hover:text-[#1c1c19]'}`}
            >
              Collections
            </button>
            <button 
              onClick={() => { setActiveTab('lookbook'); }} 
              className={`font-sans text-[12px] uppercase tracking-[0.18em] transition-colors ${activeTab === 'lookbook' ? 'text-[#1c1c19] font-semibold border-b border-[#1c1c19]' : 'text-[#4b4640] hover:text-[#1c1c19]'}`}
            >
              Lookbook [04]
            </button>
            <button 
              onClick={() => { setActiveTab('journal'); }} 
              className={`font-sans text-[12px] uppercase tracking-[0.18em] transition-colors ${activeTab === 'journal' ? 'text-[#1c1c19] font-semibold border-b border-[#1c1c19]' : 'text-[#4b4640] hover:text-[#1c1c19]'}`}
            >
              The Atelier Journal
            </button>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            
            {/* Currency Selector (Desktop) */}
            <button 
              onClick={() => setCurrency(currency === 'INR' ? 'USD' : 'INR')}
              className="hidden md:inline-flex items-center px-2 py-1 text-[11px] font-sans uppercase tracking-widest text-[#4b4640] hover:text-[#1c1c19]"
            >
              {currency}
            </button>

            {/* Search Icon */}
            <button 
              aria-label="Search" 
              onClick={() => setActiveTab('search')}
              className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center text-[#1c1c19] hover:text-[#944924] transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">search</span>
            </button>

            {/* Wishlist */}
            <button 
              aria-label="Wishlist" 
              onClick={() => setActiveTab('wishlist')}
              className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center text-[#1c1c19] hover:text-[#944924] transition-colors relative"
            >
              <span className="material-symbols-outlined text-[20px]">favorite</span>
              {wishlistIds.length > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#944924]"></span>
              )}
            </button>

            {/* Cart / Atelier Bag */}
            <button 
              aria-label="Cart" 
              onClick={() => setActiveTab('bag')}
              className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center text-[#1c1c19] hover:text-[#944924] transition-colors relative"
            >
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 px-1.5 py-0.5 text-[9px] font-semibold bg-[#1c1c19] text-[#ffffff] rounded-full min-w-[16px] text-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Profile Avatar / Auth */}
            <div className="pl-1 flex items-center">
              {user ? (
                <button 
                  onClick={() => setActiveTab('account')}
                  title={user.displayName || user.email || "Patron Account"}
                  className="w-8 h-8 rounded-full overflow-hidden border border-[#d8d0c5] hover:ring-2 hover:ring-[#944924] transition-all"
                >
                  {user.photoURL ? (
                    <img alt="Patron Profile" className="w-full h-full object-cover" src={user.photoURL} />
                  ) : (
                    <div className="w-full h-full bg-[#ebe8e3] text-[#1c1c19] flex items-center justify-center text-[11px] font-semibold">
                      {(user.displayName || user.email || 'P')[0].toUpperCase()}
                    </div>
                  )}
                </button>
              ) : (
                <button 
                  onClick={() => signInWithGoogle()}
                  className="w-8 h-8 rounded-full bg-[#ebe8e3] flex items-center justify-center text-[#1c1c19] hover:bg-[#fe9e72] hover:text-white transition-colors"
                  title="Sign In with Google"
                >
                  <span className="material-symbols-outlined text-[18px]">person</span>
                </button>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Slide-out Editorial Menu Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
            onClick={() => setDrawerOpen(false)}
          />

          <div className="relative w-full max-w-md bg-[#fcf9f4] h-full shadow-2xl flex flex-col justify-between p-6 z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#e5e2dd]">
                <div className="flex flex-col">
                  <span className="font-display text-[24px] tracking-[0.24em] uppercase text-[#1c1c19]">NAQSH</span>
                  <span className="font-sans text-[9px] tracking-[0.24em] text-[#4b4640] uppercase">The Atelier of Ancestral Prêt</span>
                </div>
                <button 
                  onClick={() => setDrawerOpen(false)} 
                  className="w-10 h-10 flex items-center justify-center text-[#1c1c19] hover:text-[#944924]"
                >
                  <span className="material-symbols-outlined text-[24px]">close</span>
                </button>
              </div>

              <div className="py-8 flex flex-col gap-6">
                <button 
                  onClick={() => { setActiveTab('home'); setDrawerOpen(false); }}
                  className="text-left font-display text-[26px] text-[#1c1c19] hover:text-[#944924] transition-colors"
                >
                  Home Lookbook
                </button>
                <button 
                  onClick={() => { setActiveTab('collections'); setDrawerOpen(false); }}
                  className="text-left font-display text-[26px] text-[#1c1c19] hover:text-[#944924] transition-colors"
                >
                  The Seasonal Archive
                </button>
                <button 
                  onClick={() => { setActiveTab('lookbook'); setDrawerOpen(false); }}
                  className="text-left font-display text-[26px] text-[#1c1c19] hover:text-[#944924] transition-colors"
                >
                  Chapter IV Editorial
                </button>
                <button 
                  onClick={() => { setActiveTab('journal'); setDrawerOpen(false); }}
                  className="text-left font-display text-[26px] text-[#1c1c19] hover:text-[#944924] transition-colors"
                >
                  The Atelier Continuum (Journal)
                </button>
                <button 
                  onClick={() => { setActiveTab('wishlist'); setDrawerOpen(false); }}
                  className="text-left font-display text-[26px] text-[#1c1c19] hover:text-[#944924] transition-colors flex items-center justify-between"
                >
                  <span>Private Wishlist</span>
                  <span className="font-sans text-[13px] text-[#944924]">[{wishlistIds.length}]</span>
                </button>
                <button 
                  onClick={() => { setActiveTab('bag'); setDrawerOpen(false); }}
                  className="text-left font-display text-[26px] text-[#1c1c19] hover:text-[#944924] transition-colors flex items-center justify-between"
                >
                  <span>Atelier Bag</span>
                  <span className="font-sans text-[13px] text-[#944924]">[{cartItemCount}]</span>
                </button>
              </div>
            </div>

            {/* Bottom Drawer Footer */}
            <div className="pt-6 border-t border-[#e5e2dd] flex flex-col gap-4">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-[#944924]">verified</span>
                    <span className="font-sans text-[13px] text-[#1c1c19] font-medium truncate max-w-[200px]">
                      {user.displayName || user.email}
                    </span>
                  </div>
                  <button 
                    onClick={() => { logOut(); setDrawerOpen(false); }}
                    className="font-sans text-[11px] uppercase tracking-widest text-[#7c766f] hover:text-[#ba1a1a]"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => { signInWithGoogle(); setDrawerOpen(false); }}
                  className="w-full py-3 bg-[#1c1c19] text-white font-sans text-[12px] uppercase tracking-widest hover:bg-[#944924] transition-colors"
                >
                  Patron Sign In
                </button>
              )}
              <p className="font-sans text-[11px] text-[#7c766f] tracking-wide">
                Certified Geo-Tagged Handlooms • 7-Day White-Glove Returns
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
