import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { categories } from "../data/catalog";
import type { CategoryId } from "../types";
import VendorCard from "../components/vendors/VendorCard";

export default function VendorsPage({ onVendor }: { onVendor: (id: string) => void }) {
  const { vendors } = useMarketplace();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const filtered = useMemo(() => vendors.filter((vendor) => {
    const haystack = `${vendor.name} ${vendor.location} ${vendor.description}`.toLocaleLowerCase();
    return (category === "all" || vendor.category === category) && haystack.includes(search.toLocaleLowerCase());
  }), [vendors, search, category]);

  return (
    <section className="section container">
      <div className="page-intro"><span className="eyebrow">KOMINOTE NOU</span><h1>Rankontre vandè KONEKTA yo</h1><p>Dekouvri biznis lokal, gade pwofil yo, epi kontakte yo dirèkteman.</p></div>
      <div className="catalog-controls"><label className="catalog-search"><Search size={20} /><input placeholder="Chèche biznis oswa vil..." value={search} onChange={(event) => setSearch(event.target.value)} /></label></div>
      <div className="filter-pills"><button className={category === "all" ? "active" : ""} onClick={() => setCategory("all")}>Tout</button>{categories.map((item) => <button key={item.id} className={category === item.id ? "active" : ""} onClick={() => setCategory(item.id)}>{item.title}</button>)}</div>
      <div className="vendors-grid">{filtered.map((vendor) => <VendorCard key={vendor.id} vendor={vendor} onProfile={onVendor} />)}</div>
      {filtered.length === 0 && <div className="empty-state">Pa gen biznis ki koresponn ak rechèch la.</div>}
    </section>
  );
}
