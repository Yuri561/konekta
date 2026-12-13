import { Heart, MapPin, MessageCircle, ShoppingCart } from "lucide-react";
import type { Product, Vendor } from "../../types";
import { useMarketplace } from "../../context/MarketplaceContext";
import { formatMoney } from "../../utils/whatsapp";

interface Props {
  product: Product;
  vendor?: Vendor;
  onProduct: (id: string) => void;
  onVendor: (id: string) => void;
}

export default function ProductCard({ product, vendor, onProduct, onVendor }: Props) {
  const { favorites, toggleFavorite, addToCart } = useMarketplace();
  const isFavorite = favorites.includes(product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <button className="image-link" onClick={() => onProduct(product.id)} aria-label={`Wè ${product.name}`}>
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        </button>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          aria-label={isFavorite ? "Retire nan favori" : "Ajoute nan favori"}
          className={`favorite-button ${isFavorite ? "selected" : ""}`}
          onClick={() => toggleFavorite(product.id)}
        ><Heart size={19} fill={isFavorite ? "currentColor" : "none"} /></button>
      </div>
      <div className="product-info">
        <button className="vendor-line" onClick={() => vendor && onVendor(vendor.id)}>{vendor?.name ?? "Vandè"} · Wè pwofil →</button>
        <div className="product-location"><MapPin size={13} /> {vendor?.location ?? "Ayiti"}</div>
        <button className="product-title" onClick={() => onProduct(product.id)}>{product.name}</button>
        <div className="product-price-row">
          <strong>{formatMoney(product.price)}</strong>
          <button className="cart-add" onClick={() => addToCart(product.id)} aria-label={`Ajoute ${product.name} nan panye`}><ShoppingCart size={19} /></button>
        </div>
        <button className="product-question" onClick={() => onProduct(product.id)}><MessageCircle size={16} /> Poze vandè a yon kesyon</button>
      </div>
    </article>
  );
}
