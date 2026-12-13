export type CategoryId = "agriculture" | "commerce" | "services" | "crafts" | "beauty" | "food";

export type Category = {
  id: CategoryId;
  title: string;
  detail: string;
  image: string;
  color: string;
};

export type Vendor = {
  id: string;
  name: string;
  category: CategoryId;
  location: string;
  description: string;
  phone: string;
  avatar: string;
  cover: string;
  hours?: string;
  isDemo?: boolean;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  category: CategoryId;
  vendorId: string;
  description: string;
  images: string[];
  badge?: string;
  createdAt: number;
};

export type CartLine = { productId: string; quantity: number };
export type Page = "home" | "market" | "vendors" | "favorites" | "sell" | "dashboard" | "cart";
