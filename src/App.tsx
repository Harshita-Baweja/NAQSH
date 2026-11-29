import React from 'react';
import { AtelierProvider, useAtelier } from './context/AtelierContext';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { Footer } from './components/Footer';

// Views
import { HomeView } from './views/HomeView';
import { CollectionsView } from './views/CollectionsView';
import { ProductDetailView } from './views/ProductDetailView';
import { ShoppingBagView } from './views/ShoppingBagView';
import { WishlistView } from './views/WishlistView';
import { SearchView } from './views/SearchView';
import { AccountView } from './views/AccountView';
import { LookbookView } from './views/LookbookView';
import { JournalView } from './views/JournalView';

const MainContent: React.FC = () => {
  const { activeTab, toastMessage } = useAtelier();

  return (
    <div className="min-h-screen flex flex-col bg-[#fcf9f4] text-[#1c1c19]">
      <Header />

      <main className="flex-1 w-full pt-16">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'collections' && <CollectionsView />}
        {activeTab === 'product' && <ProductDetailView />}
        {activeTab === 'bag' && <ShoppingBagView />}
        {activeTab === 'wishlist' && <WishlistView />}
        {activeTab === 'search' && <SearchView />}
        {activeTab === 'account' && <AccountView />}
        {activeTab === 'lookbook' && <LookbookView />}
        {activeTab === 'journal' && <JournalView />}
      </main>

      <Footer />
      <MobileNav />

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 bg-[#1c1c19] text-white text-[12px] font-sans tracking-wide uppercase shadow-xl flex items-center gap-2 border border-white/10 animate-fade-in">
          <span className="material-symbols-outlined text-[16px] text-[#fe9e72]">info</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <AtelierProvider>
      <MainContent />
    </AtelierProvider>
  );
}

export default App;
