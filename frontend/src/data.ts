import agriculture from './assets/agriculture.webp'
import fashion from './assets/fashion.webp'
import crafts from './assets/crafts.webp'
import beauty from './assets/beauty.webp'
import food from './assets/food.webp'
import services from './assets/services.webp'
import coffee from './assets/coffee.webp'
import bag from './assets/bag.webp'
import shirt from './assets/shirt.webp'
import mango from './assets/mango.webp'

export type CategoryId = 'agriculture' | 'fashion' | 'crafts' | 'beauty' | 'food' | 'services'
export type Product = { id: number; title: string; category: CategoryId; price: number; image: string; seller: string; town: string; phone?: string; images?: string[]; badge?: string; description: string }
export const categories = [
  { id: 'agriculture', name: 'Agrikilti / Pwodwi Lokal', subtitle: 'Fre, natirèl, soti nan tè nou', image: agriculture, theme: 'green' },
  { id: 'fashion', name: 'Komès', subtitle: 'Rad, akseswa ak lòt komès', image: fashion, theme: 'red' },
  { id: 'services', name: 'Sèvis', subtitle: 'Talant, konpetans, solisyon', image: services, theme: 'blue' },
  { id: 'crafts', name: 'Atizana', subtitle: 'Kreyasyon ak men lakay', image: crafts, theme: 'orange' },
  { id: 'beauty', name: 'Bote & Swen', subtitle: 'Bote natirèl, swen lakay', image: beauty, theme: 'pink' },
  { id: 'food', name: 'Manje & Pwodui Lakay', subtitle: 'Gou Ayiti sou yon sèl plas', image: food, theme: 'orange' },
] as const

export const products: Product[] = [
  { id: 1, title: 'Kafe Ayisyen 100% Natif', category: 'food', price: 12, image: coffee, seller: 'Kafe Lakay', town: 'Jakmèl', badge: 'Pi popilè', description: 'Kafe ayisyen ak yon bon sant ki soti nan rekòt lokal. Pou moun ki renmen bon kafe lakay.' },
  { id: 2, title: 'Sak Atizana Ayisyen', category: 'crafts', price: 28, image: bag, seller: 'Men Kreyatif', town: 'Pòtoprens', badge: 'Fèt alamen', description: 'Sak ki gen koulè vivan, enspire pa kreyativite ak eritaj atizanal Ayiti.' },
  { id: 3, title: 'Chemiz Ayisyen Brode', category: 'fashion', price: 35, image: shirt, seller: 'Moda Lakay', town: 'Kap Ayisyen', description: 'Chemiz klasik ak brodri elegant, enspire pa stil ak kilti ayisyen.' },
  { id: 4, title: 'Konfiti Mango Lakay', category: 'food', price: 7.5, image: mango, seller: 'Gou Lakay', town: 'Okay', badge: 'Lokal', description: 'Konfiti mango dous, enspire pa gou fwi twopikal Ayiti.' },
  { id: 5, title: 'Panye Fwi & Legim Fre', category: 'agriculture', price: 19, image: agriculture, seller: 'Jaden Lakay', town: 'Sen Mak', description: 'Yon seleksyon fwi ak legim fre ki soti nan pwodiksyon lokal.' },
  { id: 6, title: 'Set Swen Natirèl', category: 'beauty', price: 22, image: beauty, seller: 'Bèl Po', town: 'Petyonvil', description: 'Yon set swen pou po ak engredyan enspire pa bote twopikal.' },
  { id: 7, title: 'Koleksyon Rad Tradisyonèl', category: 'fashion', price: 42, image: fashion, seller: 'Moda Lakay', town: 'Kap Ayisyen', description: 'Rad kolore pou moun ki vle pote yon ti moso kilti ayisyen chak jou.' },
  { id: 8, title: 'Sèvis Dijital & Kreyatif', category: 'services', price: 25, image: services, seller: 'Nexa Studio', town: 'Pòtoprens', description: 'Sèvis konsepsyon ak sipò dijital pou biznis ki ap grandi.' },
]
