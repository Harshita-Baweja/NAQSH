export interface Product {
  id: string;
  title: string;
  subtitle?: string;
  category: string; // 'all' | 'bandhani' | 'chanderi' | 'kurtas' | 'pret' | 'dhotis' | 'jewelry'
  categoryLabel: string;
  craft: string; // e.g., 'Chanderi', 'Maheshwar', 'Kutch', 'Varanasi', 'Ajrakh', 'Kala Cotton'
  craftLabel: string; // e.g., 'Handspun Silk', 'Pleated Organza', 'Zardozi Accent', 'Resist Dye'
  price: number;
  edition: string; // 'Drop 04 // Monsoon Pret', 'Made to Measure', 'Chapter IV', 'Limited [18]', 'Pure Tussar'
  origin: string; // 'Chanderi, MP', 'Maheshwar, MP', 'Kutch, Gujarat', 'Varanasi, UP'
  weaveCode?: string;
  rating?: number;
  reviewCount?: number;
  images: string[];
  colors: {
    name: string;
    hex: string;
    bgClass?: string;
  }[];
  sizes: string[]; // e.g. ['XS', 'S', 'M', 'L', 'XL', 'Bespoke']
  description: string;
  provenance: {
    title: string;
    text: string;
    certifiedCraft?: string;
    authCode?: string;
  };
  designNotes: {
    title: string;
    text: string;
  };
  careInstructions: {
    title: string;
    text: string;
  };
  completeTheLookIds?: string[];
  stock: number;
  isNew?: boolean;
  isRare?: boolean;
  isLowStock?: boolean;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
  bespokeNotes?: string;
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
  image: string;
  craft: string;
}

export interface Order {
  id?: string;
  orderNumber: string;
  userId?: string;
  userEmail: string;
  customerName: string;
  phone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  giftPackaging: boolean;
  giftMessage?: string;
  promoCode?: string;
  status: 'confirmed' | 'artisan_weaving' | 'quality_inspected' | 'dispatched' | 'delivered';
  paymentMethod: string;
  createdAt: number;
  dispatchEstimatedDays: string;
}

export interface Review {
  id: string;
  productId: string;
  authorName: string;
  verifiedPatron: boolean;
  rating: number;
  quote: string;
  orderDetail: string;
  createdAt: string;
}

export interface GazetteSubscriber {
  id?: string;
  email: string;
  subscribedAt: number;
  source: string;
}
