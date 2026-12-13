import { ArrowRight, Store } from "lucide-react";
import { useMarketplace } from "../context/MarketplaceContext";
import Hero from "../components/home/Hero";
import CategoryGrid from "../components/home/CategoryGrid";
import Benefits from "../components/home/Benefits";
import VisionSection from "../components/home/VisionSection";
import ProductGrid from "../components/market/ProductGrid";
import VendorCard from "../components/vendors/VendorCard";
import SectionHeading from "../components/ui/SectionHeading";
import type { CategoryId } from "../types";

interface Props {
  onExplore: () => void;
  onSell: () => void;
  onCategory: (id: CategoryId) => void;
  onProduct: (id: string) => void;
  onVendor: (id: string) => void;
  onAllVendors: () => void;
}

export default function HomePage({ onExplore, onSell, onCategory, onProduct, onVendor, onAllVendors }: Props) {
  const { products, vendors } = useMarketplace();

  return (
    <>
      <Hero onExplore={onExplore} onSell={onSell} onCategory={onCategory} />
      <CategoryGrid onChoose={onCategory} />
      <section className="section container">
        <SectionHeading title="Pwodui an vedèt sou KONEKTA" subtitle="Bèl dekouvèt, gwo talan, bon pri." action="Wè plis pwodui" onAction={onExplore} />
        <ProductGrid products={products.slice(0, 6)} vendors={vendors} onProduct={onProduct} onVendor={onVendor} />
      </section>
      <section className="section container">
        <SectionHeading title="Kontakte vandè yo" subtitle="Dekouvri biznis lokal epi kontakte pwopriyetè yo dirèkteman." action="Wè tout vandè yo" onAction={onAllVendors} />
        <div className="vendors-grid">{vendors.slice(0, 4).map((vendor) => <VendorCard key={vendor.id} vendor={vendor} onProfile={onVendor} />)}</div>
      </section>
      <Benefits />
      <VisionSection onSell={onSell} onExplore={onExplore} />
      <section className="cta-section"><div className="container cta-inner"><div><span>🇭🇹 ANN GRANDI ANSANM</span><h2>Annou konekte ansanm pou yon pi bon avni!</h2><p>Ou gen pwodwi pou vann oswa sèvis pou ofri? KONEKTA se plas ou.</p></div><button className="primary-button" onClick={onSell}><Store size={19} /> Jwenn plas ou sou KONEKTA <ArrowRight size={19} /></button></div></section>
    </>
  );
}
