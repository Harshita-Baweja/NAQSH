import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged, db, collection, addDoc, getDocs, query, where } from '../lib/firebase';
import { CartItem, Product, Order } from '../types';
import { ensureDatabaseSeeded } from '../lib/seedDb';

interface AtelierContextType {
  user: User | null;
  loadingAuth: boolean;
  signInWithGoogle: () => Promise<void>;
  logOut: () => Promise<void>;
  
  products: Product[];
  loadingProducts: boolean;
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
  
  cart: CartItem[];
  addToCart: (product: Product, color?: string, size?: string, bespokeNotes?: string) => void;
  removeFromCart: (productId: string, size?: string) => void;
  updateCartQuantity: (productId: string, delta: number, size?: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;
  
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  
  orders: Order[];
  createOrder: (orderData: Partial<Order>) => Promise<Order>;
  
  toastMessage: string | null;
  showToast: (msg: string) => void;
  
  // Navigation / views
  activeTab: 'home' | 'collections' | 'product' | 'bag' | 'wishlist' | 'search' | 'account' | 'lookbook' | 'journal';
  setActiveTab: (tab: 'home' | 'collections' | 'product' | 'bag' | 'wishlist' | 'search' | 'account' | 'lookbook' | 'journal') => void;
  viewProduct: (product: Product) => void;

  // Search & Filter state
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedCraftFilter: string | null;
  setSelectedCraftFilter: (craft: string | null) => void;
}

const AtelierContext = createContext<AtelierContextType | null>(null);

export const AtelierProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("naqsh_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("naqsh_wishlist");
      return saved ? JSON.parse(saved) : ["obsidian-draped-sari", "ivory-chanderi-angrakha"];
    } catch {
      return [];
    }
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'collections' | 'product' | 'bag' | 'wishlist' | 'search' | 'account' | 'lookbook' | 'journal'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCraftFilter, setSelectedCraftFilter] = useState<string | null>(null);

  // Sync auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser: User | null) => {
      setUser(currentUser);
      setLoadingAuth(false);
      if (currentUser) {
        loadUserOrders(currentUser.email || currentUser.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  // Fetch / Seed Products
  useEffect(() => {
    async function loadData() {
      setLoadingProducts(true);
      const prods = await ensureDatabaseSeeded();
      setProducts(prods);
      // Initialize pre-selected PDP item from design
      const mainPdp = prods.find((p: Product) => p.id === "obsidian-sculpted-chanderi-angrakha") || prods[0];
      if (mainPdp) {
        setSelectedProduct(mainPdp);
      }
      setLoadingProducts(false);
    }
    loadData();
  }, []);

  // Sync Cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("naqsh_cart", JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  // Sync Wishlist to localStorage & Firestore
  useEffect(() => {
    try {
      localStorage.setItem("naqsh_wishlist", JSON.stringify(wishlistIds));
    } catch (e) {
      console.error(e);
    }
  }, [wishlistIds]);

  const loadUserOrders = async (userKey: string) => {
    try {
      const q = query(collection(db, "orders"), where("userEmail", "==", userKey));
      const snap = await getDocs(q);
      const list: Order[] = [];
      snap.forEach((d: any) => list.push({ id: d.id, ...(d.data() as Omit<Order, 'id'>) }));
      setOrders(list.sort((a, b) => b.createdAt - a.createdAt));
    } catch (err) {
      console.warn("Could not load user orders from Firestore:", err);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const signInWithGoogle = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      setUser(res.user);
      showToast(`Welcome to the Atelier, ${res.user.displayName || 'Patron'}`);
    } catch (error: any) {
      console.error("Sign in failed:", error);
      showToast("Sign in was cancelled or encountered an issue.");
    }
  };

  const logOut = async () => {
    try {
      await signOut(auth);
      setUser(null);
      showToast("Signed out of your Patron account.");
    } catch (error) {
      console.error("Sign out error", error);
    }
  };

  const addToCart = (product: Product, color?: string, size?: string, bespokeNotes?: string) => {
    const chosenColor = color || (product.colors[0]?.name ?? "Obsidian Noir");
    const chosenSize = size || "S";

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.productId === product.id && item.selectedSize === chosenSize && item.selectedColor === chosenColor);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += 1;
        return next;
      }
      return [...prev, {
        productId: product.id,
        product,
        quantity: 1,
        selectedColor: chosenColor,
        selectedSize: chosenSize,
        bespokeNotes
      }];
    });

    showToast(`Added ${product.title} to Atelier Bag`);
  };

  const removeFromCart = (productId: string, size?: string) => {
    setCart(prev => prev.filter(item => {
      if (size) {
        return !(item.productId === productId && item.selectedSize === size);
      }
      return item.productId !== productId;
    }));
    showToast("Piece removed from Atelier Bag");
  };

  const updateCartQuantity = (productId: string, delta: number, size?: string) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.productId === productId && (!size || item.selectedSize === size)) {
          const nextQty = Math.max(1, Math.min(5, item.quantity + delta));
          return { ...item, quantity: nextQty };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast("Removed from your Private Wishlist");
        return prev.filter(id => id !== productId);
      } else {
        showToast("Saved to your Private Wishlist");
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlistIds.includes(productId);

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const viewProduct = (prod: Product) => {
    setSelectedProduct(prod);
    setActiveTab('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const createOrder = async (orderData: Partial<Order>): Promise<Order> => {
    const orderNumber = "NQ-" + Math.floor(100000 + Math.random() * 900000);
    const newOrder: Order = {
      orderNumber,
      userId: user?.uid,
      userEmail: orderData.userEmail || user?.email || "patron@atelier-naqsh.com",
      customerName: orderData.customerName || user?.displayName || "Atelier Patron",
      phone: orderData.phone || "+91 98100 12345",
      shippingAddress: orderData.shippingAddress || {
        street: "7 Heritage Enclave, Civil Lines",
        city: "New Delhi",
        state: "Delhi NCR",
        postalCode: "110054",
        country: "India"
      },
      items: cart.map(c => ({
        productId: c.productId,
        title: c.product.title,
        price: c.product.price,
        quantity: c.quantity,
        selectedColor: c.selectedColor,
        selectedSize: c.selectedSize,
        image: c.product.images[0],
        craft: c.product.craft
      })),
      subtotal: cartTotal,
      discount: orderData.discount || 0,
      tax: Math.round(cartTotal * 0.12),
      total: cartTotal - (orderData.discount || 0),
      giftPackaging: !!orderData.giftPackaging,
      giftMessage: orderData.giftMessage,
      promoCode: orderData.promoCode,
      status: 'confirmed',
      paymentMethod: orderData.paymentMethod || 'UPI / NetBanking',
      createdAt: Date.now(),
      dispatchEstimatedDays: "3–4 working days"
    };

    try {
      const docRef = await addDoc(collection(db, "orders"), newOrder);
      newOrder.id = docRef.id;
    } catch (err) {
      console.warn("Saving to Firestore fallback to local orders:", err);
      newOrder.id = "local-" + Date.now();
    }

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  return (
    <AtelierContext.Provider
      value={{
        user,
        loadingAuth,
        signInWithGoogle,
        logOut,
        products,
        loadingProducts,
        selectedProduct,
        setSelectedProduct,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartItemCount,
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        orders,
        createOrder,
        toastMessage,
        showToast,
        activeTab,
        setActiveTab,
        viewProduct,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedCraftFilter,
        setSelectedCraftFilter
      }}
    >
      {children}
    </AtelierContext.Provider>
  );
};

export const useAtelier = () => {
  const context = useContext(AtelierContext);
  if (!context) {
    throw new Error("useAtelier must be used within an AtelierProvider");
  }
  return context;
};
