import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Camera,
  CheckCircle2,
  CircleAlert,
  ClipboardList,
  ExternalLink,
  Heart,
  MessageCircle,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Store,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useMemo } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { categories } from "../data/catalog";
import type { Page } from "../types";
import { formatMoney, whatsappLink } from "../utils/whatsapp";

interface Props {
  navigate: (page: Page) => void;
  onProduct: (id: string) => void;
  onVendor: (id: string) => void;
}

export default function DashboardPage({ navigate, onProduct, onVendor }: Props) {
  const { products, vendors, myVendorId, cart, favorites } = useMarketplace();
  const shop = vendors.find((vendor) => vendor.id === myVendorId);
  const myProducts = useMemo(
    () => products.filter((product) => product.vendorId === myVendorId),
    [myVendorId, products],
  );
  const inventoryValue = myProducts.reduce((total, item) => total + item.price, 0);
  const hasWhatsApp = Boolean(shop?.phone && whatsappLink(shop.phone, "Bonjou"));
  const progress = [Boolean(shop), Boolean(shop?.description), Boolean(shop?.avatar), hasWhatsApp, myProducts.length > 0];
  const progressPercent = Math.round((progress.filter(Boolean).length / progress.length) * 100);
  const stats = [
    { label: "Pwodui pibliye", value: String(myProducts.length), icon: Package, detail: "Nan boutik ou", tone: "blue" },
    { label: "Valè lis pwodwi", value: formatMoney(inventoryValue), icon: Wallet, detail: "Sòm pri lis yo, pa lavant", tone: "orange" },
    { label: "Favori lokal", value: String(favorites.length), icon: Heart, detail: "Sou aparèy sa a", tone: "pink" },
    { label: "Atik nan panye", value: String(cart.reduce((sum, line) => sum + line.quantity, 0)), icon: ShoppingBag, detail: "Sou aparèy sa a", tone: "green" },
  ];

  return (
    <div className="dashboard-page">
      <section className="dashboard-banner">
        <div className="container dashboard-banner-inner">
          <div>
            <span className="dashboard-kicker"><BarChart3 size={16} /> ESPAS BIZNIS KONEKTA</span>
            <h1>Bonjou, {shop?.name ?? "antreprenè"}! <span>👋🏽</span></h1>
            <p>Jere boutik ou, pwodwi ou ak kontak kliyan yo nan yon sèl espas.</p>
            <div className="dashboard-actions">
              <button className="primary-button" onClick={() => navigate("sell")}><Plus size={18} /> {shop ? "Ajoute / modifye pwodwi" : "Kreye boutik mwen"}</button>
              {shop && <button className="dashboard-outline" onClick={() => onVendor(shop.id)}><ExternalLink size={17} /> Wè pwofil piblik la</button>}
            </div>
          </div>
          <div className="dashboard-banner-graphic" aria-hidden="true"><Store size={78} /><span>KONEKTA</span><small>Biznis ou gen plas li isit la.</small></div>
        </div>
      </section>

      <div className="container dashboard-body">
        <div className="dashboard-topline">
          <div><span className="eyebrow">REZIME BOUTIK LA</span><h2>Tablo kontwòl mwen</h2></div>
          <span className="dashboard-demo-pill"><CircleAlert size={15} /> Done demonstrasyon lokal</span>
        </div>
        <div className="dashboard-stats">
          {stats.map(({ label, value, icon: Icon, detail, tone }) => (
            <article className={`dashboard-stat tone-${tone}`} key={label}>
              <span className="dashboard-stat-icon"><Icon size={23} /></span>
              <div><p>{label}</p><strong>{value}</strong><small>{detail}</small></div>
            </article>
          ))}
        </div>

        <div className="dashboard-main-grid">
          <section className="dashboard-panel dashboard-profile-panel">
            <div className="dashboard-panel-title"><div><span className="eyebrow">PREMYE ETAP</span><h3>Pwofil biznis ou</h3></div><BadgeCheck size={23} /></div>
            <div className="dashboard-progress-line"><strong>{progressPercent}% konplete</strong><span>{progress.filter(Boolean).length} / 5 etap</span></div>
            <div className="dashboard-progress"><span style={{ width: `${progressPercent}%` }} /></div>
            <div className="dashboard-checklist">
              {[
                [Boolean(shop), "Kreye pwofil biznis ou"],
                [Boolean(shop?.description), "Ajoute yon bon deskripsyon"],
                [Boolean(shop?.avatar), "Mete foto oswa logo biznis la"],
                [hasWhatsApp, "Aktive kontak sou WhatsApp"],
                [myProducts.length > 0, "Pibliye premye pwodwi ou"],
              ].map(([done, label]) => <div key={String(label)} className={done ? "done" : ""}><CheckCircle2 size={18} /> {label}</div>)}
            </div>
            <button className="dashboard-text-action" onClick={() => navigate("sell")}>Konplete pwofil la <ArrowRight size={17} /></button>
          </section>
          <section className="dashboard-panel dashboard-tools">
            <div className="dashboard-panel-title"><div><span className="eyebrow">ZOUTI OU YO</span><h3>Travay pi fasil</h3></div><TrendingUp size={23} /></div>
            <div className="dashboard-tool-list">
              <button onClick={() => navigate("sell")}><span className="tool-icon orange"><Camera size={21} /></span><span><strong>Mete nouvo pwodwi</strong><small>Foto nan galri oswa kamera telefòn ou</small></span><ArrowRight size={18}/></button>
              <button onClick={() => navigate("sell")}><span className="tool-icon blue"><Store size={21} /></span><span><strong>Jere enfòmasyon boutik la</strong><small>Non, kote, kouvèti ak deskripsyon</small></span><ArrowRight size={18}/></button>
              <button onClick={() => navigate("vendors")}><span className="tool-icon purple"><ClipboardList size={21} /></span><span><strong>Dekouvri lòt biznis yo</strong><small>Wè kijan kominote KONEKTA ap grandi</small></span><ArrowRight size={18}/></button>
              <button onClick={() => navigate("market")}><span className="tool-icon green"><ShoppingBag size={21} /></span><span><strong>Eksplore mache a</strong><small>Chèche nan sis kategori nou yo</small></span><ArrowRight size={18}/></button>
            </div>
          </section>
        </div>

        <div className="dashboard-main-grid dashboard-bottom-grid">
          <section className="dashboard-panel">
            <div className="dashboard-panel-title"><div><span className="eyebrow">KATALÒG</span><h3>Pwodui mwen yo</h3></div><button className="dashboard-text-action" onClick={() => navigate("sell")}>Jere tout <ArrowRight size={17}/></button></div>
            {myProducts.length ? (
              <div className="dashboard-products">
                {myProducts.slice(0, 5).map((product) => (
                  <button key={product.id} onClick={() => onProduct(product.id)}>
                    <img src={product.images[0]} alt="" />
                    <span><strong>{product.name}</strong><small>{categories.find((c) => c.id === product.category)?.title}</small></span>
                    <b>{formatMoney(product.price)}</b>
                    <ArrowRight size={17} />
                  </button>
                ))}
              </div>
            ) : <div className="dashboard-empty"><Package size={33}/><h4>Ou poko pibliye okenn pwodwi.</h4><p>Ajoute bon foto, pri ak deskripsyon pou premye kliyan yo dekouvri biznis ou.</p><button className="primary-button small" onClick={() => navigate("sell")}>Ajoute premye pwodwi a</button></div>}
          </section>
          <section className="dashboard-panel dashboard-contact-panel">
            <div className="dashboard-panel-title"><div><span className="eyebrow">KONTAK DIRÈK</span><h3>WhatsApp biznis ou</h3></div><MessageCircle size={24}/></div>
            <p>Kliyan yo ka poze kesyon sou yon pwodwi oswa kontakte w sou paj boutik ou. Yo voye mesaj la atravè WhatsApp yo.</p>
            <div className={`dashboard-whatsapp-state ${hasWhatsApp ? "ready" : "pending"}`}>
              {hasWhatsApp ? <CheckCircle2 size={20} /> : <CircleAlert size={20} />}
              <div><strong>{hasWhatsApp ? "WhatsApp pare" : "WhatsApp poko aktive"}</strong><small>{hasWhatsApp ? shop?.phone : "Ajoute yon nimewo avèk endikatif peyi a (+509)."}</small></div>
            </div>
            {hasWhatsApp && shop ? <a className="dashboard-whatsapp-link" href={whatsappLink(shop.phone, `Bonjou ${shop.name}, mwen ta renmen jwenn plis enfòmasyon.`) ?? "#"} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Teste lyen WhatsApp la <ExternalLink size={16}/></a> : <button className="dashboard-whatsapp-link" onClick={() => navigate("sell")}><Plus size={18}/> Ajoute nimewo WhatsApp</button>}
            <div className="dashboard-privacy"><ShieldCheck size={19}/><span>Pa gen peman ni mesaj k ap pase atravè KONEKTA nan demonstrasyon sa a. Se vandè ak kliyan ki kominike dirèkteman.</span></div>
          </section>
        </div>
      </div>
    </div>
  );
}
