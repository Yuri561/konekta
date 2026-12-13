import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { categories } from "../data/catalog";
import { useMarketplace } from "../context/MarketplaceContext";
import type { CategoryId } from "../types";
import ProductGrid from "../components/market/ProductGrid";

interface Props {
  search: string;
  onSearch: (text: string) => void;
  category: CategoryId | "all";
  onCategory: (id: CategoryId | "all") => void;
  onProduct: (id: string) => void;
  onVendor: (id: string) => void;
}

export default function MarketPage({ search, onSearch, category, onCategory, onProduct, onVendor }: Props) {
  const { products, vendors } = useMarketplace();
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(() => {
    const query = search.toLocaleLowerCase().trim();
    const result = products.filter((product) => {
      const vendor = vendors.find((item) => item.id === product.vendorId);
      const matchesQuery = !query || [product.name, product.description, vendor?.name, vendor?.location].some((text) => text?.toLocaleLowerCase().includes(query));
      return matchesQuery && (category === "all" || product.category === category);
    });
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "newest") result.sort((a, b) => b.createdAt - a.createdAt);
    return result;
  }, [category, products, search, sort, vendors]);

  return (
    <section className="section container">
      <div className="page-intro"><span className="eyebrow">MACHE KONEKTA</span><h1>Eksplore bon bagay lakay</h1><p>Pwodwi, sèvis ak opòtinite — soti Ayiti rive nan dyaspora a.</p></div>
      <div className="catalog-controls">
        <label className="catalog-search"><Search size={20} /><input value={search} placeholder="Chèche pwodui, sèvis, oswa vandè..." onChange={(event) => onSearch(event.target.value)} /></label>
        <label className="select-label"><SlidersHorizontal size={18} /><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="newest">Pi resan</option><option value="low">Pri ki pi ba</option><option value="high">Pri ki pi wo</option></select></label>
      </div>
      <div className="filter-pills"><button className={category === "all" ? "active" : ""} onClick={() => onCategory("all")}>Tout kategori</button>{categories.map((item) => <button className={category === item.id ? "active" : ""} key={item.id} onClick={() => onCategory(item.id)}>{item.title}</button>)}</div>
      <p className="results-count">{filtered.length} rezilta</p>
      <ProductGrid products={filtered} vendors={vendors} onProduct={onProduct} onVendor={onVendor} />
    </section>
  );
}
