import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { starterProducts, starterVendors } from "../data/catalog";
import type { CartLine, Product, Vendor } from "../types";

type MarketplaceValue = {
  products: Product[];
  vendors: Vendor[];
  favorites: string[];
  cart: CartLine[];
  myVendorId: string | null;
  toggleFavorite: (id: string) => void;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  changeQuantity: (id: string, delta: number) => void;
  saveVendor: (vendor: Vendor) => void;
  saveProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
};

const MarketplaceContext = createContext<MarketplaceValue | null>(null);

const showExamples = import.meta.env.VITE_SHOW_EXAMPLE_LISTINGS !== "false";

function initialCatalog<T extends { id: string }>(key: string, samples: T[]): T[] {
  // Keep real listings already saved in this browser; add examples only when enabled.
  const saved = stored<T[]>(key, []);
  const real = saved.filter((item) => !item.id.startsWith("example-"));
  return showExamples ? [...real, ...samples] : real;
}

function stored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => initialCatalog("konekta.products.live.v1", starterProducts));
  const [vendors, setVendors] = useState<Vendor[]>(() => initialCatalog("konekta.vendors.live.v1", starterVendors));
  const [favorites, setFavorites] = useState<string[]>(() => stored("konekta.favorites.live.v1", []));
  const [cart, setCart] = useState<CartLine[]>(() => stored("konekta.cart.live.v1", []));
  const [myVendorId, setMyVendorId] = useState<string | null>(() => stored("konekta.owner.live.v1", null));

  useEffect(() => {
    try {
      localStorage.setItem("konekta.products.live.v1", JSON.stringify(products));
      localStorage.setItem("konekta.vendors.live.v1", JSON.stringify(vendors));
      localStorage.setItem("konekta.favorites.live.v1", JSON.stringify(favorites));
      localStorage.setItem("konekta.cart.live.v1", JSON.stringify(cart));
      localStorage.setItem("konekta.owner.live.v1", JSON.stringify(myVendorId));
    } catch {
      // Browser storage may fill up with uploaded photos; a backend is required for production.
    }
  }, [products, vendors, favorites, cart, myVendorId]);

  const value = useMemo<MarketplaceValue>(() => ({
    products,
    vendors,
    favorites,
    cart,
    myVendorId,
    toggleFavorite(id) {
      setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    },
    addToCart(id) {
      setCart((current) => {
        const exists = current.find((item) => item.productId === id);
        return exists
          ? current.map((item) => item.productId === id ? { ...item, quantity: item.quantity + 1 } : item)
          : [...current, { productId: id, quantity: 1 }];
      });
    },
    removeFromCart(id) {
      setCart((current) => current.filter((item) => item.productId !== id));
    },
    changeQuantity(id, delta) {
      setCart((current) => current.map((item) => item.productId === id ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0));
    },
    saveVendor(vendor) {
      setVendors((current) => current.some((item) => item.id === vendor.id)
        ? current.map((item) => item.id === vendor.id ? vendor : item)
        : [...current, vendor]);
      setMyVendorId(vendor.id);
    },
    saveProduct(product) {
      setProducts((current) => current.some((item) => item.id === product.id)
        ? current.map((item) => item.id === product.id ? product : item)
        : [product, ...current]);
    },
    deleteProduct(id) {
      setProducts((current) => current.filter((item) => item.id !== id));
      setCart((current) => current.filter((item) => item.productId !== id));
    },
  }), [products, vendors, favorites, cart, myVendorId]);

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace(): MarketplaceValue {
  const value = useContext(MarketplaceContext);
  if (!value) throw new Error("useMarketplace requires MarketplaceProvider");
  return value;
}
