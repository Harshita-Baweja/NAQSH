import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';

export const AccountView: React.FC = () => {
  const { user, signInWithGoogle, logOut, orders } = useAtelier();
  const [activeTab, setActiveTab] = useState<'orders' | 'measurements' | 'provenance'>('orders');

  return (
    <div className="flex flex-col w-full pb-24 max-w-4xl mx-auto px-4 md:px-8 pt-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#e5e2dd] gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-[#ebe8e3] border border-[#d8d0c5] flex items-center justify-center">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="Patron" className="w-full h-full object-cover" />
            ) : (
              <span className="material-symbols-outlined text-[32px] text-[#7c766f]">person</span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-[24px] text-[#1c1c19]">
                {user?.displayName || "Atelier Patron"}
              </h1>
              <span className="material-symbols-outlined text-[#944924] text-[18px]">verified</span>
            </div>
            <p className="font-sans text-[13px] text-[#4b4640]">
              {user?.email || "Signed in as Private Collector"}
            </p>
          </div>
        </div>

        <div>
          {user ? (
            <button
              onClick={logOut}
              className="px-4 py-2 border border-[#d8d0c5] font-sans text-[11px] uppercase tracking-wider text-[#1c1c19] hover:bg-[#ba1a1a] hover:text-white hover:border-[#ba1a1a] transition-colors"
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={signInWithGoogle}
              className="px-6 py-2.5 bg-[#1c1c19] text-white font-sans text-[12px] uppercase tracking-wider hover:bg-[#944924] transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">lock</span>
              <span>Sign In with Google</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-[#e5e2dd] pt-4 mb-6">
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 font-sans text-[12px] uppercase tracking-wider ${
            activeTab === 'orders' ? 'border-b-2 border-[#1c1c19] font-semibold text-[#1c1c19]' : 'text-[#7c766f]'
          }`}
        >
          Curated Orders ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('measurements')}
          className={`pb-3 font-sans text-[12px] uppercase tracking-wider ${
            activeTab === 'measurements' ? 'border-b-2 border-[#1c1c19] font-semibold text-[#1c1c19]' : 'text-[#7c766f]'
          }`}
        >
          Bespoke Measurements
        </button>
        <button
          onClick={() => setActiveTab('provenance')}
          className={`pb-3 font-sans text-[12px] uppercase tracking-wider ${
            activeTab === 'provenance' ? 'border-b-2 border-[#1c1c19] font-semibold text-[#1c1c19]' : 'text-[#7c766f]'
          }`}
        >
          GI Weave Certificates
        </button>
      </div>

      {/* Orders View */}
      {activeTab === 'orders' && (
        <div className="flex flex-col gap-4">
          {orders.length === 0 ? (
            <div className="p-8 text-center bg-white border border-[#e5e2dd]">
              <span className="material-symbols-outlined text-[36px] text-[#7c766f] mb-2">inventory_2</span>
              <p className="font-display text-[18px] text-[#1c1c19] mb-1">No Orders Yet</p>
              <p className="font-sans text-[13px] text-[#4b4640]">Your bespoke tailoring and certified handloom orders will appear here.</p>
            </div>
          ) : (
            orders.map(order => (
              <div key={order.orderNumber} className="bg-white p-5 border border-[#e5e2dd] shadow-sm">
                <div className="flex flex-wrap justify-between items-baseline pb-3 border-b border-[#e5e2dd] gap-2">
                  <div>
                    <span className="font-sans text-[11px] uppercase tracking-widest text-[#944924] font-semibold block">
                      Order {order.orderNumber}
                    </span>
                    <span className="font-sans text-[12px] text-[#7c766f]">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-[#f6f3ee] text-[#944924] font-sans text-[10px] uppercase font-semibold">
                      {order.status === 'confirmed' ? 'In Atelier Crafting' : order.status}
                    </span>
                    <span className="font-sans text-[15px] font-semibold text-[#1c1c19]">
                      ₹{order.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="py-4 flex flex-col gap-3">
                  {order.items.map((it, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <img src={it.image} alt={it.title} className="w-14 h-18 object-cover border border-[#e5e2dd]" />
                      <div className="flex-1">
                        <h4 className="font-sans text-[14px] text-[#1c1c19] font-medium">{it.title}</h4>
                        <p className="font-sans text-[12px] text-[#7c766f]">
                          {it.selectedColor} • Size {it.selectedSize} • Qty {it.quantity}
                        </p>
                        <p className="font-sans text-[11px] text-[#944924]">GI Certified: {it.craft}</p>
                      </div>
                      <span className="font-sans text-[13px] text-[#1c1c19] font-semibold">
                        ₹{(it.price * it.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#e5e2dd] flex justify-between items-center text-[12px] font-sans text-[#4b4640]">
                  <span>Courier: Express White-Glove (Insured)</span>
                  <span>Dispatch: {order.dispatchEstimatedDays}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Bespoke Measurements */}
      {activeTab === 'measurements' && (
        <div className="bg-white p-6 border border-[#e5e2dd]">
          <h3 className="font-display text-[20px] text-[#1c1c19] mb-2">Bespoke Fit Calibration</h3>
          <p className="font-sans text-[13px] text-[#4b4640] mb-4 leading-relaxed">
            Record your bespoke measurements calibrated by master imperial tailors. Whenever you select "Bespoke" on any silhouette, our cutters automatically refer to this profile.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#7c766f] font-sans mb-1 font-semibold">Bust / Chest (in)</label>
              <input defaultValue="36" className="w-full p-2.5 bg-[#fcf9f4] border border-[#d8d0c5] text-[13px] font-sans" />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#7c766f] font-sans mb-1 font-semibold">Shoulder Width (in)</label>
              <input defaultValue="15" className="w-full p-2.5 bg-[#fcf9f4] border border-[#d8d0c5] text-[13px] font-sans" />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#7c766f] font-sans mb-1 font-semibold">Waistline (in)</label>
              <input defaultValue="28" className="w-full p-2.5 bg-[#fcf9f4] border border-[#d8d0c5] text-[13px] font-sans" />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#7c766f] font-sans mb-1 font-semibold">Overall Height</label>
              <input defaultValue="5'9'' (175 cm)" className="w-full p-2.5 bg-[#fcf9f4] border border-[#d8d0c5] text-[13px] font-sans" />
            </div>
          </div>

          <button className="px-6 py-2.5 bg-[#1c1c19] text-white font-sans text-[11px] uppercase tracking-widest hover:bg-[#944924]">
            Update Patron Measurements
          </button>
        </div>
      )}

      {/* GI Certificates */}
      {activeTab === 'provenance' && (
        <div className="bg-white p-6 border border-[#e5e2dd] flex flex-col gap-4">
          <h3 className="font-display text-[20px] text-[#1c1c19]">Authenticity &amp; Geo-Tagged Registry</h3>
          <p className="font-sans text-[13px] text-[#4b4640] leading-relaxed">
            Every NAQSH silhouette holds a registered Geographical Indication (GI) identification code verified by regional weaver guilds.
          </p>

          <div className="divide-y divide-[#ebe8e3]">
            <div className="py-3 flex justify-between items-center">
              <div>
                <span className="font-sans text-[13px] font-semibold text-[#1c1c19] block">Chanderi Weavers Guild, Madhya Pradesh</span>
                <span className="font-sans text-[11px] text-[#7c766f]">Code: MP-CHD-2024-918 • 70/30 Mulberry Silk &amp; Organic Cotton</span>
              </div>
              <span className="material-symbols-outlined text-[#944924]">verified</span>
            </div>
            <div className="py-3 flex justify-between items-center">
              <div>
                <span className="font-sans text-[13px] font-semibold text-[#1c1c19] block">Kutch Traditional Bandhani &amp; Ajrakh Guild</span>
                <span className="font-sans text-[11px] text-[#7c766f]">Code: GJ-KUT-2024-302 • 100% Natural Madder &amp; Indigo Dyes</span>
              </div>
              <span className="material-symbols-outlined text-[#944924]">verified</span>
            </div>
            <div className="py-3 flex justify-between items-center">
              <div>
                <span className="font-sans text-[13px] font-semibold text-[#1c1c19] block">Maheshwar Riverbed Handloom Society</span>
                <span className="font-sans text-[11px] text-[#7c766f]">Code: MP-MAH-2024-112 • Reversible Bugdi Zari Border</span>
              </div>
              <span className="material-symbols-outlined text-[#944924]">verified</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
