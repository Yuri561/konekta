import agriculture from "../assets/agriculture.webp";
import fashion from "../assets/fashion.webp";
import services from "../assets/services.webp";
import crafts from "../assets/crafts.webp";
import beauty from "../assets/beauty.webp";
import food from "../assets/food.webp";
import coffee from "../assets/coffee.webp";
import bag from "../assets/bag.webp";
import shirt from "../assets/shirt.webp";
import mango from "../assets/mango.webp";
import type { Category, Product, Vendor } from "../types";

export const categories: Category[] = [
  { id: "agriculture", title: "Agrikilti / Pwodwi Lokal", detail: "Fwi, legim ak rekòt", image: agriculture, color: "#1aa451" },
  { id: "commerce", title: "Komès", detail: "Rad, boutik ak lavant", image: fashion, color: "#f58219" },
  { id: "services", title: "Sèvis", detail: "Metye ak pwofesyonèl", image: services, color: "#1764c5" },
  { id: "crafts", title: "Atizana", detail: "Kreyasyon fèt alamen", image: crafts, color: "#853bd2" },
  { id: "beauty", title: "Bote & Swen", detail: "Swen, cheve ak kosmetik", image: beauty, color: "#e84b8f" },
  { id: "food", title: "Manje & Pwodui Lakay", detail: "Manje, konfiti ak kafe", image: food, color: "#e74a31" },
];

// These are fictional sample storefronts. Numbers intentionally blank until real vendors provide them.
export const starterVendors: Vendor[] = [
  { id: "jaden-lakay", name: "Jaden Lakay", category: "agriculture", location: "Petyonvil, Lwès", description: "Fwi, legim ak pwodwi agrikòl fre, dirèk nan jaden nou.", phone: "", avatar: agriculture, cover: agriculture, hours: "Lendi–Samdi", isDemo: true },
  { id: "men-kreyatif", name: "Men Kreyatif", category: "crafts", location: "Jakmèl, Sidès", description: "Atizana ayisyen, sak, panyen ak kreyasyon ki fèt alamen.", phone: "", avatar: bag, cover: crafts, isDemo: true },
  { id: "moda-lakay", name: "Moda Lakay", category: "commerce", location: "Kap Ayisyen, Nò", description: "Rad ak akseswa pou mete koulè Ayiti nan lavi w.", phone: "", avatar: shirt, cover: fashion, isDemo: true },
  { id: "bèl-po", name: "Bèl Po", category: "beauty", location: "Dèlma, Lwès", description: "Pwodwi swen natirèl pou po, cheve ak byennèt.", phone: "", avatar: beauty, cover: beauty, isDemo: true },
  { id: "kafe-lakay", name: "Kafe Lakay", category: "food", location: "Jakmèl, Sidès", description: "Kafe natif ak pwodwi lokal ki pote bon gou lakay.", phone: "", avatar: coffee, cover: food, isDemo: true },
  { id: "nexa-studio", name: "Nexa Studio", category: "services", location: "Pòtoprens, Lwès", description: "Sèvis kreyatif ak solisyon dijital pou antreprenè.", phone: "", avatar: services, cover: services, isDemo: true },
];

export const starterProducts: Product[] = [
  { id: "kafe-001", name: "Kafe Ayisyen 100% Natif", price: 12, category: "food", vendorId: "kafe-lakay", description: "Kafe ayisyen ak bon sant, ideyal pou chak maten.", images: [coffee], badge: "Pi popilè", createdAt: 1 },
  { id: "sak-002", name: "Sak Atizana Ayisyen", price: 28, category: "crafts", vendorId: "men-kreyatif", description: "Sak kolore ki fèt alamen avèk anpil swen.", images: [bag], badge: "Fèt alamen", createdAt: 2 },
  { id: "chemiz-003", name: "Chemiz Ayisyen Brode", price: 35, category: "commerce", vendorId: "moda-lakay", description: "Chemiz brode ki pote élégans ak fyète lokal.", images: [shirt], createdAt: 3 },
  { id: "konfiti-004", name: "Konfiti Mango Lakay", price: 7.5, category: "food", vendorId: "kafe-lakay", description: "Konfiti mango pou manje ak pen, kasav, oswa kòm kado.", images: [mango], badge: "Lokal", createdAt: 4 },
  { id: "panye-005", name: "Panye Fwi & Legim Fre", price: 19, category: "agriculture", vendorId: "jaden-lakay", description: "Yon bèl seleksyon fwi ak legim sezon an.", images: [agriculture], createdAt: 5 },
  { id: "swen-006", name: "Set Swen Natirèl", price: 22, category: "beauty", vendorId: "bèl-po", description: "Pwodwi swen po ak cheve nan yon sèl set.", images: [beauty], createdAt: 6 },
  { id: "service-007", name: "Konsepsyon Logo Biznis", price: 45, category: "services", vendorId: "nexa-studio", description: "Sèvis konsepsyon vizyèl pou pwojè w.", images: [services], createdAt: 7 },
];

export function categoryTitle(id: string): string {
  return categories.find((category) => category.id === id)?.title ?? "Lòt";
}
