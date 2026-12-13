import { MessageCircle, Minus, Plus, Trash2 } from "lucide-react";
import { useMarketplace } from "../context/MarketplaceContext";
import { formatMoney, hasWhatsApp, openWhatsApp } from "../utils/whatsapp";

export default function CartPage() {
  const { cart, products, vendors, changeQuantity, removeFromCart } = useMarketplace();
  const groups = vendors.map((vendor) => ({
    vendor,
    lines: cart.flatMap((item) => {
      const product = products.find((candidate) => candidate.id === item.productId && candidate.vendorId === vendor.id);
      return product ? [{ product, quantity: item.quantity }] : [];
    }),
  })).filter((group) => group.lines.length > 0);

  return (
    <section className="section container"><div className="page-intro"><span className="eyebrow">KÒMAND OU</span><h1>Panye mwen</h1><p>Chak vandè resevwa pwòp mesaj pa li sou WhatsApp.</p></div>
      {groups.length === 0 && <div className="empty-state">Panye w la vid. Ajoute kèk pwodui pou kòmanse.</div>}
      <div className="cart-groups">{groups.map(({ vendor, lines }) => {
        const total = lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
        const message = `Bonjou ${vendor.name}! Mwen ta renmen mande sou pwodwi sa yo mwen wè sou KONEKTA:\n${lines.map(({ product, quantity }) => `• ${product.name} × ${quantity} — ${formatMoney(product.price * quantity)}`).join("\n")}\nTotal estimatif: ${formatMoney(total)}. Èske yo disponib?`;
        return <article className="cart-vendor" key={vendor.id}><div className="cart-vendor-head"><h2>{vendor.name}</h2><strong>{formatMoney(total)}</strong></div>{lines.map(({ product, quantity }) => <div key={product.id} className="cart-line"><img src={product.images[0]} alt="" /><div><h3>{product.name}</h3><small>{formatMoney(product.price)}</small></div><div className="cart-line-actions"><button aria-label="Retire yon" onClick={() => changeQuantity(product.id, -1)}><Minus size={17} /></button>{quantity}<button aria-label="Ajoute yon" onClick={() => changeQuantity(product.id, 1)}><Plus size={17} /></button><button aria-label="Efase" onClick={() => removeFromCart(product.id)}><Trash2 size={17} /></button></div></div>)}<button className="whatsapp-button" disabled={!hasWhatsApp(vendor.phone)} onClick={() => openWhatsApp(vendor.phone, message)}><MessageCircle size={18} /> {hasWhatsApp(vendor.phone) ? "Mande sou WhatsApp" : "Vandè a poko bay nimewo"}</button></article>;
      })}</div>
    </section>
  );
}
