import { ArrowLeft, Clock3, MapPin, MessageCircle, Phone, Share2, Store } from "lucide-react";
import type { Product, Vendor } from "../../types";
import { useMarketplace } from "../../context/MarketplaceContext";
import { categoryTitle } from "../../data/catalog";
import { hasWhatsApp, normalizePhone, openWhatsApp } from "../../utils/whatsapp";
import ProductGrid from "../market/ProductGrid";

interface Props {
  vendor: Vendor;
  onBack: () => void;
  onProduct: (id: string) => void;
  onVendor: (id: string) => void;
}

export default function VendorProfile({ vendor, onBack, onProduct, onVendor }: Props) {
  const { vendors, products } = useMarketplace();
  const vendorProducts: Product[] = products.filter((product) => product.vendorId === vendor.id);
  const contactReady = hasWhatsApp(vendor.phone);

  async function share() {
    const description = `Dekouvri ${vendor.name} sou KONEKTA — ${vendor.description}`;
    if (navigator.share) {
      try { await navigator.share({ title: vendor.name, text: description, url: window.location.href }); } catch { /* dismissed */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${description}\n${window.location.href}`);
      alert("Lyen an kopye!");
    }
  }

  return (
    <section className="section container vendor-profile-page">
      <button className="back-button" onClick={onBack}><ArrowLeft size={18} /> Retounen sou lis vandè yo</button>
      <div className="profile-cover"><img src={vendor.cover} alt="" /></div>
      <div className="profile-overview">
        <img className="profile-avatar" src={vendor.avatar} alt="" />
        <div className="profile-meta"><span className="eyebrow">BIZNIS SOU KONEKTA</span><h1>{vendor.name}</h1><p><MapPin size={16} /> {vendor.location} · {categoryTitle(vendor.category)}</p></div>
        <button className="secondary-button compact" onClick={() => { void share(); }}><Share2 size={18} /> Pataje</button>
      </div>
      <div className="profile-content-grid">
        <div><h2>Konsènan biznis sa a</h2><p>{vendor.description}</p><p className="profile-hours"><Clock3 size={18} /> {vendor.hours || "Orè poko disponib"}</p></div>
        <aside className="contact-card"><Store size={25} /><h3>Kontakte {vendor.name}</h3><p>Poze kesyon, mande disponibilite, oswa pale sou yon kòmand.</p><button className="whatsapp-button wide" disabled={!contactReady} onClick={() => openWhatsApp(vendor.phone, `Bonjou ${vendor.name}! Mwen wè pwofil ou sou KONEKTA. Mwen ta renmen pale avè w.`)}><MessageCircle size={20} /> {contactReady ? "Ekri sou WhatsApp" : "Nimewo WhatsApp pa disponib"}</button><a className={`phone-button full ${!contactReady ? "disabled" : ""}`} href={contactReady ? `tel:+${normalizePhone(vendor.phone)}` : undefined}><Phone size={17} /> Rele vandè a</a></aside>
      </div>
      <div className="profile-products"><h2>Pwodui & sèvis {vendor.name}</h2><ProductGrid products={vendorProducts} vendors={vendors} onProduct={onProduct} onVendor={onVendor} /></div>
    </section>
  );
}
