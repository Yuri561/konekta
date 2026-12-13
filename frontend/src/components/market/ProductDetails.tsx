import { ArrowLeft, Heart, MessageCircle, Minus, Plus, ShoppingCart } from "lucide-react";
import { useState } from "react";
import type { Product, Vendor } from "../../types";
import { useMarketplace } from "../../context/MarketplaceContext";
import { formatMoney, hasWhatsApp, openWhatsApp } from "../../utils/whatsapp";

interface Props {
  product: Product;
  vendor?: Vendor;
  onBack: () => void;
  onVendor: (id: string) => void;
}

export default function ProductDetails({ product, vendor, onBack, onVendor }: Props) {
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { favorites, toggleFavorite, addToCart } = useMarketplace();
  const contactReady = vendor ? hasWhatsApp(vendor.phone) : false;

  const message = `Bonjou! Mwen wè ${product.name} sou KONEKTA. Pri: ${formatMoney(product.price)}. Mwen enterese nan ${quantity} inite. Èske li disponib?`;

  return (
    <section className="section container">
      <button className="back-button" onClick={onBack}><ArrowLeft size={18} /> Retounen nan mache a</button>
      <div className="details-grid">
        <div className="details-images">
          <img className="details-primary-image" src={product.images[imageIndex] ?? product.images[0]} alt={product.name} />
          {product.images.length > 1 && <div className="detail-thumbs">{product.images.map((image, index) => <button key={index} className={imageIndex === index ? "active" : ""} onClick={() => setImageIndex(index)}><img src={image} alt={`${product.name} foto ${index + 1}`} /></button>)}</div>}
        </div>
        <div className="details-content">
          <span className="eyebrow">PWODWI SOU KONEKTA</span>
          <h1>{product.name}</h1>
          <strong className="details-price">{formatMoney(product.price)}</strong>
          <p>{product.description}</p>
          {vendor && <button className="vendor-details-link" onClick={() => onVendor(vendor.id)}><img src={vendor.avatar} alt="" /><span><strong>{vendor.name}</strong><small>{vendor.location} · Wè pwofil vandè a →</small></span></button>}
          <div className="quantity-picker"><span>Kantite</span><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Diminye"><Minus size={17} /></button><b>{quantity}</b><button onClick={() => setQuantity((value) => value + 1)} aria-label="Ogmante"><Plus size={17} /></button></div>
          <div className="details-actions">
            <button className="primary-button" onClick={() => { for (let i = 0; i < quantity; i++) addToCart(product.id); }}><ShoppingCart size={19} /> Ajoute nan panye</button>
            <button className={`favorite-button large ${favorites.includes(product.id) ? "selected" : ""}`} onClick={() => toggleFavorite(product.id)} aria-label="Favori"><Heart fill={favorites.includes(product.id) ? "currentColor" : "none"} /></button>
          </div>
          <button className="whatsapp-button wide" disabled={!contactReady} onClick={() => vendor && openWhatsApp(vendor.phone, message)}><MessageCircle size={20} /> {contactReady ? "Ekri vandè a sou WhatsApp" : "WhatsApp poko disponib"}</button>
          {!contactReady && <p className="helper-text">Vandè demonstrasyon sa a poko bay yon nimewo WhatsApp. Nou pa envante nimewo kontak.</p>}
        </div>
      </div>
    </section>
  );
}
