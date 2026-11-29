import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';

export const ShoppingBagView: React.FC = () => {
  const { 
    cart, 
    cartTotal, 
    removeFromCart, 
    updateCartQuantity, 
    clearCart, 
    createOrder, 
    setActiveTab, 
    showToast,
    viewProduct
  } = useAtelier();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [giftPackaging, setGiftPackaging] = useState(true);
  const [giftMessage, setGiftMessage] = useState('');
  const [showGiftMessageInput, setShowGiftMessageInput] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutCompleteOrder, setCheckoutCompleteOrder] = useState<any | null>(null);

  // Milestone Gift logic from Stitch Screen 4: 
  // "Add ₹3,500 more to unlock an archival Hand-Block Mulberry Silk Stole."
  const giftTargetThreshold = 35000;
  const awayFromGift = Math.max(0, giftTargetThreshold - cartTotal);
  const giftProgressPercent = Math.min(100, Math.round((cartTotal / giftTargetThreshold) * 100));

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === 'ATELIER10' || code === 'HERITAGE') {
      const disc = Math.round(cartTotal * 0.10);
      setDiscountAmount(disc);
      setPromoMessage({
        text: 'Private client code applied: 10% privilege savings courtesy of NAQSH.',
        isError: false
      });
      showToast("Private client privilege 10% applied");
    } else if (code.length > 0) {
      setDiscountAmount(0);
      setPromoMessage({
        text: 'The provided invitation code is invalid or has expired.',
        isError: true
      });
    }
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      showToast("Your Atelier Bag is empty");
      return;
    }
    setIsCheckingOut(true);
    try {
      const order = await createOrder({
        discount: discountAmount,
        giftPackaging,
        giftMessage: showGiftMessageInput ? giftMessage : undefined,
        promoCode: promoInput.trim().toUpperCase() || undefined
      });
      setCheckoutCompleteOrder(order);
      showToast(`Order ${order.orderNumber} confirmed with White-Glove courier dispatch.`);
    } catch (err) {
      console.error("Order creation failed", err);
      showToast("Order could not be processed. Please try again.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  const subtotal = cartTotal;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  if (checkoutCompleteOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-[#f6f3ee] flex items-center justify-center text-[#944924] mb-4 border border-[#e5e2dd]">
          <span className="material-symbols-outlined text-[32px]">check_circle</span>
        </div>
        <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#944924] font-semibold">
          Order Authenticated &amp; Confirmed
        </span>
        <h1 className="font-display text-[32px] text-[#1c1c19] mt-2 mb-3">
          Thank you for patronizing NAQSH
        </h1>
        <p className="font-sans text-[14px] text-[#4b4640] max-w-md mb-6 leading-relaxed">
          Your order <strong className="text-[#1c1c19]">{checkoutCompleteOrder.orderNumber}</strong> is being woven and tailored by master artisans. Certified provenance paperwork and tracking will be delivered to your registered dispatch coordinates.
        </p>

        <div className="w-full bg-[#f6f3ee] p-5 border border-[#e5e2dd] text-left mb-6">
          <div className="flex justify-between items-center mb-2 pb-2 border-b border-[#e5e2dd]">
            <span className="font-sans text-[12px] uppercase text-[#4b4640]">Estimated Dispatch:</span>
            <span className="font-sans text-[12px] font-semibold text-[#1c1c19]">3–4 Working Days</span>
          </div>
          <div className="flex justify-between items-center mb-2 pb-2 border-b border-[#e5e2dd]">
            <span className="font-sans text-[12px] uppercase text-[#4b4640]">Packaging:</span>
            <span className="font-sans text-[12px] font-semibold text-[#1c1c19]">
              {checkoutCompleteOrder.giftPackaging ? "Keepsake Casket & Molten Beeswax Seal" : "Standard Archive Packaging"}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-sans text-[12px] uppercase text-[#4b4640]">Total Paid:</span>
            <span className="font-sans text-[15px] font-semibold text-[#1c1c19]">
              ₹{checkoutCompleteOrder.total.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => { setCheckoutCompleteOrder(null); setActiveTab('collections'); }}
            className="px-6 py-3 bg-[#1c1c19] text-white font-sans text-[12px] uppercase tracking-widest hover:bg-[#944924]"
          >
            Explore More Weaves
          </button>
          <button 
            onClick={() => { setCheckoutCompleteOrder(null); setActiveTab('account'); }}
            className="px-6 py-3 bg-[#f6f3ee] text-[#1c1c19] font-sans text-[12px] uppercase tracking-widest hover:bg-[#ebe8e3]"
          >
            View Order Log
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full pb-36 max-w-2xl mx-auto">
      
      {/* 1. Progress Milestone / Value Added Delight */}
      <section className="bg-[#f6f3ee] px-4 md:px-6 py-5 border-b border-[#e5e2dd]">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-sans text-[11px] text-[#4b4640] uppercase tracking-wider font-semibold">
            Complimentary Atelier Gift
          </span>
          <span className="font-sans text-[11px] text-[#944924] font-semibold">
            {awayFromGift > 0 ? `₹${awayFromGift.toLocaleString('en-IN')} Away` : "Unlocked"}
          </span>
        </div>
        <p className="font-sans text-[13px] text-[#1c1c19] mb-3">
          {awayFromGift > 0 ? (
            <>
              Add <span className="font-semibold text-[#944924]">₹{awayFromGift.toLocaleString('en-IN')}</span> more to unlock an archival Hand-Block Mulberry Silk Stole.
            </>
          ) : (
            <span className="text-[#944924] font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">celebration</span>
              Archival Hand-Block Mulberry Silk Stole added to your shipment!
            </span>
          )}
        </p>
        
        {/* Visual Progress Bar */}
        <div className="w-full bg-[#e5e2dd] h-1 relative overflow-hidden">
          <div 
            className="bg-[#944924] h-full transition-all duration-700 ease-out"
            style={{ width: `${giftProgressPercent}%` }}
          />
        </div>
      </section>

      {/* 2. Title Sub-bar */}
      <div className="px-4 md:px-6 pt-5 pb-2 flex items-baseline justify-between">
        <h2 className="font-display text-[22px] text-[#1c1c19] tracking-wide font-normal">
          Selected Pieces
        </h2>
        <span className="font-sans text-[11px] text-[#4b4640] tracking-widest font-semibold">
          [ {cart.length.toString().padStart(2, '0')} ITEMS ]
        </span>
      </div>

      {/* 3. Cart Items List */}
      <section className="px-4 md:px-6 flex flex-col gap-4 py-2">
        {cart.length === 0 ? (
          <div className="p-8 text-center bg-[#ffffff] border border-[#e5e2dd] shadow-sm my-4">
            <span className="material-symbols-outlined text-[36px] text-[#7c766f] mb-2">shopping_bag</span>
            <p className="font-display text-[20px] text-[#1c1c19] mb-1">Your Atelier Bag is unadorned</p>
            <p className="font-sans text-[13px] text-[#4b4640] mb-4">Discover heirloom weaves crafted in limited small batches.</p>
            <button
              onClick={() => setActiveTab('collections')}
              className="px-6 py-2.5 bg-[#1c1c19] text-white font-sans text-[11px] uppercase tracking-widest hover:bg-[#944924]"
            >
              Browse Collections
            </button>
          </div>
        ) : (
          cart.map((item, index) => (
            <div 
              key={`${item.productId}-${item.selectedSize}-${index}`}
              className="bg-[#ffffff] p-3 border border-[#e5e2dd] shadow-sm flex gap-3 relative transition-all duration-300 hover:shadow-md"
            >
              {/* Image & Craft Tag */}
              <div 
                onClick={() => viewProduct(item.product)}
                className="w-24 h-32 flex-shrink-0 bg-[#f0ede9] overflow-hidden relative cursor-pointer"
              >
                <img 
                  src={item.product.images[0]} 
                  alt={item.product.title} 
                  className="w-full h-full object-cover object-center"
                />
                <span className="absolute bottom-0 left-0 bg-[#ebe8e3] px-1.5 py-0.5 font-sans text-[9px] uppercase tracking-wider text-[#1c1c19]">
                  {item.product.craft}
                </span>
              </div>

              {/* Detail Info */}
              <div className="flex flex-col justify-between flex-1 min-w-0">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h3 
                      onClick={() => viewProduct(item.product)}
                      className="font-sans text-[14px] text-[#1c1c19] font-medium truncate cursor-pointer hover:text-[#944924]"
                    >
                      {item.product.title}
                    </h3>
                    <button 
                      aria-label="Remove Piece"
                      onClick={() => removeFromCart(item.productId, item.selectedSize)}
                      className="text-[#7c766f] hover:text-[#ba1a1a] transition-colors p-1"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>

                  <p className="font-sans text-[13px] text-[#4b4640] mt-0.5">
                    {item.selectedColor} • Size {item.selectedSize}
                  </p>

                  <div className="mt-1 flex items-center gap-2">
                    <button 
                      onClick={() => viewProduct(item.product)}
                      className="text-[#4b4640] font-sans text-[11px] underline underline-offset-4 hover:text-[#1c1c19] transition-colors"
                    >
                      Edit Fit
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  {/* Quantity Stepper */}
                  <div className="flex items-center bg-[#f6f3ee] px-2 py-1 gap-3 border border-[#e5e2dd]">
                    <button 
                      onClick={() => updateCartQuantity(item.productId, -1, item.selectedSize)}
                      className="text-[#1c1c19] hover:text-[#944924] text-sm font-semibold leading-none px-1"
                    >
                      −
                    </button>
                    <span className="font-sans text-[12px] text-[#1c1c19] font-semibold">
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => updateCartQuantity(item.productId, 1, item.selectedSize)}
                      className="text-[#1c1c19] hover:text-[#944924] text-sm font-semibold leading-none px-1"
                    >
                      +
                    </button>
                  </div>

                  <span className="font-sans text-[15px] text-[#1c1c19] font-semibold tabular-nums">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </section>

      {/* 4. Luxury Packaging & Keepsake Option */}
      <section className="px-4 md:px-6 py-2">
        <div className="bg-[#f6f3ee] p-4 border border-[#e5e2dd] relative overflow-hidden transition-all duration-300">
          <div className="flex items-start gap-3">
            <div className="pt-0.5">
              <input 
                type="checkbox"
                id="gifting-opt"
                checked={giftPackaging}
                onChange={(e) => setGiftPackaging(e.target.checked)}
                className="w-4 h-4 rounded-none accent-[#1c1c19] cursor-pointer"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="material-symbols-outlined text-[#944924] text-[18px]">redeem</span>
                <label htmlFor="gifting-opt" className="font-sans text-[14px] font-medium text-[#1c1c19] cursor-pointer">
                  Atelier Keepsake Box &amp; Archival Wrapping
                </label>
              </div>
              <p className="font-sans text-[12.5px] text-[#4b4640] leading-relaxed">
                Rigid keepsake casket wrapped in sun-dried banana-fiber parchment, sealed with molten beeswax, accompanied by a handwritten calligraphy card.
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="font-sans text-[11px] text-[#944924] uppercase font-semibold">
                  Complimentary
                </span>
                <span className="text-[#cdc5bd] text-xs">•</span>
                <button 
                  onClick={() => setShowGiftMessageInput(!showGiftMessageInput)}
                  className="font-sans text-[11px] text-[#1c1c19] underline underline-offset-4 hover:text-[#944924] transition-colors"
                >
                  {showGiftMessageInput ? "Close Message" : "Add Personal Message"}
                </button>
              </div>

              {showGiftMessageInput && (
                <div className="mt-3">
                  <textarea 
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    placeholder="Enter custom calligraphy note message for recipient..."
                    rows={2}
                    className="w-full p-2 bg-[#fcf9f4] border border-[#d8d0c5] text-[12px] font-sans outline-none focus:border-[#1c1c19]"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Concierge WhatsApp Banner */}
      <section className="px-4 md:px-6 py-1">
        <div className="bg-[#ebe8e3] px-4 py-3 flex items-center justify-between border border-[#e5e2dd]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#fcf9f4] flex items-center justify-center flex-shrink-0 text-[#1c1c19]">
              <span className="material-symbols-outlined text-[18px]">forum</span>
            </div>
            <div className="truncate">
              <p className="font-sans text-[13px] font-medium text-[#1c1c19]">
                Sizing or Custom Drape Inquiries?
              </p>
              <p className="font-sans text-[11px] text-[#4b4640]">
                Live Master Drape Consultation Available
              </p>
            </div>
          </div>
          <a 
            href="https://wa.me" 
            target="_blank" 
            rel="noreferrer"
            className="flex-shrink-0 ml-2 font-sans text-[11px] text-[#944924] hover:text-[#1c1c19] font-semibold flex items-center gap-0.5 transition-colors"
          >
            WHATSAPP <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
          </a>
        </div>
      </section>

      {/* 6. Private Client Code */}
      <section className="px-4 md:px-6 pt-3">
        <div className="bg-[#ffffff] p-2.5 flex items-center justify-between border border-[#e5e2dd] shadow-sm">
          <div className="flex items-center gap-2 flex-1 mr-3">
            <span className="material-symbols-outlined text-[#7c766f] text-[20px]">style</span>
            <input 
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Private Client Code (e.g. ATELIER10)"
              className="w-full bg-transparent font-sans text-[13px] text-[#1c1c19] placeholder:text-[#7c766f] focus:outline-none uppercase tracking-wider"
            />
          </div>
          <button 
            onClick={applyPromo}
            className="bg-[#1c1c19] text-white px-4 py-2 font-sans text-[11px] uppercase tracking-widest hover:bg-[#944924] transition-colors font-semibold"
          >
            Apply
          </button>
        </div>
        {promoMessage && (
          <p className={`font-sans text-[12px] mt-1.5 ${promoMessage.isError ? 'text-[#ba1a1a]' : 'text-[#944924]'}`}>
            {promoMessage.text}
          </p>
        )}
      </section>

      {/* 7. Financial Breakdown */}
      <section className="px-4 md:px-6 pt-3 pb-2">
        <div className="bg-[#ffffff] p-4 border border-[#e5e2dd] shadow-sm flex flex-col gap-2.5">
          <div className="flex justify-between items-center">
            <span className="font-sans text-[13px] text-[#4b4640]">Bag Subtotal</span>
            <span className="font-sans text-[14px] text-[#1c1c19] tabular-nums font-medium">
              ₹{subtotal.toLocaleString('en-IN')}
            </span>
          </div>

          {discountAmount > 0 && (
            <div className="flex justify-between items-center text-[#944924]">
              <span className="font-sans text-[13px]">Privilege Savings</span>
              <span className="font-sans text-[14px] tabular-nums font-semibold">
                -₹{discountAmount.toLocaleString('en-IN')}
              </span>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="font-sans text-[13px] text-[#4b4640]">Express Domestic Courier</span>
            <span className="font-sans text-[11px] text-[#944924] uppercase font-semibold">
              Complimentary
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-sans text-[13px] text-[#4b4640]">Estimated Taxes Included</span>
            <span className="font-sans text-[12px] text-[#4b4640]">GST (12%)</span>
          </div>

          <div className="bg-[#e5e2dd] h-[1px] w-full my-1"></div>

          <div className="flex justify-between items-baseline">
            <span className="font-display text-[20px] text-[#1c1c19]">Total Order</span>
            <span className="font-display text-[22px] text-[#1c1c19] font-semibold tabular-nums">
              ₹{finalTotal.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </section>

      {/* 8. Sticky Bottom Checkout Deck */}
      <div className="sticky bottom-0 z-40 bg-[#fcf9f4]/95 backdrop-blur-md px-4 md:px-6 py-3 border-t border-[#e5e2dd] shadow-xl flex flex-col gap-1 pb-safe">
        <button 
          onClick={handleCheckout}
          disabled={cart.length === 0 || isCheckingOut}
          className="w-full bg-[#1c1c19] text-white py-3.5 px-4 font-sans text-[12px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#944924] transition-all active:scale-[0.99] disabled:opacity-50 font-semibold"
        >
          <span className="material-symbols-outlined text-[18px]">lock</span>
          <span>{isCheckingOut ? "Calibrating Order..." : `Proceed to Secure Checkout — ₹${finalTotal.toLocaleString('en-IN')}`}</span>
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </button>

        <div className="flex items-center justify-center gap-2 text-[#4b4640] pt-1">
          <span className="font-sans text-[10px] tracking-wider uppercase text-[#7c766f]">
            UPI • Cards • NetBanking • Klarna
          </span>
        </div>
      </div>

      {/* 9. Artisanal Trust Pledges */}
      <section className="px-4 md:px-6 py-6 bg-[#f6f3ee] mt-4 border-t border-[#e5e2dd]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-[#fcf9f4] flex items-center justify-center flex-shrink-0 text-[#944924] border border-[#e5e2dd]">
              <span className="material-symbols-outlined text-[20px]">verified</span>
            </div>
            <div>
              <h4 className="font-sans text-[14px] font-medium text-[#1c1c19]">100% Authentic Handcraft</h4>
              <p className="font-sans text-[12px] text-[#4b4640] mt-0.5">
                Certified geo-tagged handlooms by master weavers across Varanasi, Chanderi, and Kutch.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-[#fcf9f4] flex items-center justify-center flex-shrink-0 text-[#944924] border border-[#e5e2dd]">
              <span className="material-symbols-outlined text-[20px]">published_with_changes</span>
            </div>
            <div>
              <h4 className="font-sans text-[14px] font-medium text-[#1c1c19]">7-Day Atelier Returns</h4>
              <p className="font-sans text-[12px] text-[#4b4640] mt-0.5">
                Complimentary white-glove reverse pickup and alteration consultation at your doorstep.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-[#fcf9f4] flex items-center justify-center flex-shrink-0 text-[#944924] border border-[#e5e2dd]">
              <span className="material-symbols-outlined text-[20px]">eco</span>
            </div>
            <div>
              <h4 className="font-sans text-[14px] font-medium text-[#1c1c19]">Carbon-Neutral Journey</h4>
              <p className="font-sans text-[12px] text-[#4b4640] mt-0.5">
                Zero single-use plastics. Every shipment offsets craft transit emissions locally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Editorial Signature Footer */}
      <footer className="py-12 px-4 text-center flex flex-col items-center">
        <span className="font-display text-[44px] md:text-[56px] text-[#1c1c19]/20 uppercase tracking-widest select-none">
          NAQSH
        </span>
        <p className="font-sans text-[11px] text-[#7c766f] mt-1 tracking-widest uppercase">
          The Atelier of Ancestral Pret
        </p>
      </footer>

    </div>
  );
};
