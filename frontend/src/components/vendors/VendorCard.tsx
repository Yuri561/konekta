import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Vendor } from "../../types";
import { categoryTitle } from "../../data/catalog";
import { hasWhatsApp, normalizePhone, openWhatsApp } from "../../utils/whatsapp";

interface Props {
  vendor: Vendor;
  onProfile: (id: string) => void;
}

export default function VendorCard({ vendor, onProfile }: Props) {
  const contactReady = hasWhatsApp(vendor.phone);

  return (
    <article className="vendor-card">
      <div className="vendor-cover"><img src={vendor.cover} alt="" /></div>
      <div className="vendor-card-body">
        <img className="vendor-avatar" src={vendor.avatar} alt="" />
        <div className="vendor-card-head"><h3>{vendor.name} {vendor.isDemo && <span className="example-label">Egzanp</span>}</h3><span>{categoryTitle(vendor.category)}</span></div>
        <p className="vendor-place"><MapPin size={15} /> {vendor.location}</p>
        <p className="vendor-description">{vendor.description}</p>
        <button className="vendor-profile-button" onClick={() => onProfile(vendor.id)}>Wè pwofil & pwodwi <ArrowRight size={16} /></button>
        <div className="vendor-contact-actions">
          <button className="whatsapp-button" disabled={!contactReady} onClick={() => openWhatsApp(vendor.phone, `Bonjou ${vendor.name}! Mwen jwenn biznis ou sou KONEKTA. Mwen ta renmen plis enfòmasyon.`)}><MessageCircle size={17} /> WhatsApp</button>
          <a className={`phone-button ${!contactReady ? "disabled" : ""}`} href={contactReady ? `tel:+${normalizePhone(vendor.phone)}` : undefined} onClick={(event) => { if (!contactReady) event.preventDefault(); }}><Phone size={16} /> Rele</a>
        </div>
        {!contactReady && <small className="unavailable-contact">Nimewo kontak ap vini.</small>}
      </div>
    </article>
  );
}
