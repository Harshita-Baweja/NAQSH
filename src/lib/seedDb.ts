import { db, collection, getDocs, doc, setDoc, getDoc } from './firebase';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS } from '../data/seedData';
import { Product } from '../types';

let isSeeding = false;

export async function ensureDatabaseSeeded(): Promise<Product[]> {
  if (isSeeding) return INITIAL_PRODUCTS;
  isSeeding = true;
  try {
    const productsRef = collection(db, "products");
    const snapshot = await getDocs(productsRef);

    if (!snapshot.empty) {
      const items: Product[] = [];
      snapshot.forEach(docSnap => {
        items.push({ id: docSnap.id, ...(docSnap.data() as Omit<Product, 'id'>) });
      });
      isSeeding = false;
      return items;
    }

    // If empty, seed initial products to Firestore
    console.log("Seeding Firestore with NAQSH Stitch Collection...");
    for (const prod of INITIAL_PRODUCTS) {
      const { id, ...data } = prod;
      await setDoc(doc(db, "products", id), data);
    }

    // Seed initial reviews
    for (const rev of INITIAL_REVIEWS) {
      const { id, ...data } = rev;
      await setDoc(doc(db, "reviews", id), data);
    }

    console.log("Seeding completed successfully.");
    isSeeding = false;
    return INITIAL_PRODUCTS;
  } catch (error) {
    console.warn("Firestore seed/fetch encountered network/permission state. Falling back to authentic Stitch dataset:", error);
    isSeeding = false;
    return INITIAL_PRODUCTS;
  }
}
