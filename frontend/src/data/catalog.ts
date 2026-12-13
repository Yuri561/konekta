import agriculture from "../assets/agriculture-new.webp";
import fashion from "../assets/commerce-new.webp";
import services from "../assets/services-new.webp";
import crafts from "../assets/crafts-new.webp";
import beauty from "../assets/beauty-new.webp";
import food from "../assets/food-new.webp";
import coffeeImage from "../assets/coffee.webp";
import bagImage from "../assets/bag.webp";
import shirtImage from "../assets/shirt.webp";
import mangoImage from "../assets/mango.webp";
import type { Category, Product, Vendor } from "../types";

export const categories: Category[] = [
  { id: "agriculture", title: "Agrikilti / Pwodwi Lokal", detail: "Fwi, legim ak rekòt", image: agriculture, color: "#1aa451" },
  { id: "commerce", title: "Komès", detail: "Rad, boutik ak lavant", image: fashion, color: "#f58219" },
  { id: "services", title: "Sèvis", detail: "Metye ak pwofesyonèl", image: services, color: "#1764c5" },
  { id: "crafts", title: "Atizana", detail: "Kreyasyon fèt alamen", image: crafts, color: "#853bd2" },
  { id: "beauty", title: "Bote & Swen", detail: "Swen, cheve ak kosmetik", image: beauty, color: "#e84b8f" },
  { id: "food", title: "Manje & Pwodui Lakay", detail: "Manje, konfiti ak kafe", image: food, color: "#e74a31" },
];

// These six example storefronts are fictional. Replace them with registered businesses.
// Phone numbers are blank intentionally: no WhatsApp or call button opens a fake number.
export const starterVendors: Vendor[] = [
  {
    id: "example-jaden-lakay", name: "Jaden Lakay", category: "agriculture",
    location: "Petyonvil, Lwès", description: "Yon egzanp paj pou pwodui agrikòl: bannann, mango, zaboka ak legim.",
    phone: "", avatar: agriculture, cover: agriculture, isDemo: true,
  },
  {
    id: "example-moda-kreyol", name: "Moda Kreyòl", category: "commerce",
    location: "Pòtoprens, Lwès", description: "Egzanp boutik rad, akseswa, ak mòd ayisyen.",
    phone: "", avatar: fashion, cover: fashion, isDemo: true,
  },
  {
    id: "example-sevis-plus", name: "Sèvis Plus", category: "services",
    location: "Kafou, Lwès", description: "Egzanp pwofil yon teknisyen pou reparasyon ak enstalasyon.",
    phone: "", avatar: services, cover: services, isDemo: true,
  },
  {
    id: "example-atizana-lakay", name: "Atizana Lakay", category: "crafts",
    location: "Jakmèl, Sidès", description: "Egzanp kreyasyon atizanal tankou panyen, sak ak dekorasyon.",
    phone: "", avatar: crafts, cover: crafts, isDemo: true,
  },
  {
    id: "example-bote-natirel", name: "Bote Natirèl", category: "beauty",
    location: "Delma, Lwès", description: "Egzanp pwodwi swen po ak cheve, savon, ak lwil natirèl.",
    phone: "", avatar: beauty, cover: beauty, isDemo: true,
  },
  {
    id: "example-gou-lakay", name: "Gou Lakay", category: "food",
    location: "Okap, Nò", description: "Egzanp pwodwi lokal tankou kafe, konfiti ak ti goute.",
    phone: "", avatar: food, cover: food, isDemo: true,
  },
];

// Illustrative prices only. They do not represent real seller offers.
export const starterProducts: Product[] = [
  { id: "example-p-01", name: "Panyen fwi ak legim", price: 15, category: "agriculture", vendorId: "example-jaden-lakay", description: "Egzanp pake pwodui lokal fre.", images: [agriculture], badge: "Egzanp", createdAt: 1000 },
  { id: "example-p-02", name: "Bannann vèt lokal", price: 4, category: "agriculture", vendorId: "example-jaden-lakay", description: "Egzanp pwodwi rekòt lokal.", images: [agriculture], badge: "Egzanp", createdAt: 1001 },
  { id: "example-p-03", name: "Rad ak akseswa", price: 24, category: "commerce", vendorId: "example-moda-kreyol", description: "Egzanp koleksyon rad ak akseswa.", images: [fashion], badge: "Egzanp", createdAt: 1002 },
  { id: "example-p-04", name: "Chemiz brode", price: 32, category: "commerce", vendorId: "example-moda-kreyol", description: "Egzanp chemiz ayisyen ak brode.", images: [shirtImage], badge: "Egzanp", createdAt: 1003 },
  { id: "example-p-05", name: "Sèvis reparasyon", price: 35, category: "services", vendorId: "example-sevis-plus", description: "Egzanp sèvis depanaj ak antretyen; pri a se ilistrasyon.", images: [services], badge: "Egzanp", createdAt: 1004 },
  { id: "example-p-06", name: "Enstalasyon teknik", price: 50, category: "services", vendorId: "example-sevis-plus", description: "Egzanp sèvis enstalasyon ekipman.", images: [services], badge: "Egzanp", createdAt: 1005 },
  { id: "example-p-07", name: "Sak atizana", price: 28, category: "crafts", vendorId: "example-atizana-lakay", description: "Egzanp sak ki fèt ak materyèl natirèl.", images: [bagImage, crafts], badge: "Egzanp", createdAt: 1006 },
  { id: "example-p-08", name: "Panyen dekoratif", price: 20, category: "crafts", vendorId: "example-atizana-lakay", description: "Egzanp panyen ak atizana lokal.", images: [crafts], badge: "Egzanp", createdAt: 1007 },
  { id: "example-p-09", name: "Set swen natirèl", price: 22, category: "beauty", vendorId: "example-bote-natirel", description: "Egzanp set savon, lwil ak krèm.", images: [beauty], badge: "Egzanp", createdAt: 1008 },
  { id: "example-p-10", name: "Lwil pou cheve", price: 12, category: "beauty", vendorId: "example-bote-natirel", description: "Egzanp pwodwi swen cheve.", images: [beauty], badge: "Egzanp", createdAt: 1009 },
  { id: "example-p-11", name: "Kafe ayisyen", price: 12, category: "food", vendorId: "example-gou-lakay", description: "Egzanp yon pake kafe lokal.", images: [coffeeImage, food], badge: "Egzanp", createdAt: 1010 },
  { id: "example-p-12", name: "Konfiti mango", price: 7.5, category: "food", vendorId: "example-gou-lakay", description: "Egzanp konfiti mango atizanal.", images: [mangoImage, food], badge: "Egzanp", createdAt: 1011 },
];

export function categoryTitle(id: string): string {
  return categories.find((category) => category.id === id)?.title ?? "Lòt";
}
