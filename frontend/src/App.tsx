import AuthModal, { type AuthMode } from "./components/auth/AuthModal";
import PageLoader from "./components/ui/PageLoader";
import { useEffect, useState } from "react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import HomePage from "./pages/HomePage";
import MarketPage from "./pages/MarketPage";
import VendorsPage from "./pages/VendorsPage";
import SellerPage from "./pages/SellerPage";
import CartPage from "./pages/CartPage";
import DashboardPage from "./pages/DashboardPage";
import VendorProfile from "./components/vendors/VendorProfile";
import ProductDetails from "./components/market/ProductDetails";
import ProductGrid from "./components/market/ProductGrid";
import { useMarketplace } from "./context/MarketplaceContext";
import type { CategoryId, Page } from "./types";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const { vendors, products, favorites } = useMarketplace();
  const vendor = vendors.find((item) => item.id === selectedVendor);
  const product = products.find((item) => item.id === selectedProduct);

  function navigate(nextPage: Page) {
    setLoading(true);
    setPage(nextPage);
    setSelectedVendor(null);
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showVendor(id: string) {
    setSelectedVendor(id);
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showProduct(id: string) {
    setSelectedProduct(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function filterCategory(id: CategoryId) {
    setCategory(id);
    setSearch("");
    navigate("market");
  }

  useEffect(() => { document.title = "KONEKTA — Ayiti ak dyaspora a"; }, []);
  useEffect(() => { if (!loading) return; const timeout = window.setTimeout(() => setLoading(false), 320); return () => window.clearTimeout(timeout); }, [loading, page]);

  return (
    <div className="app-shell">
      <Header page={page} navigate={navigate} search={search} onSearch={setSearch} onAuth={setAuthMode} />
      {loading && <PageLoader />}
      <AuthModal mode={authMode} onModeChange={setAuthMode} />
      <main id="main-content">
        {product ? (
          <ProductDetails product={product} vendor={vendors.find((item) => item.id === product.vendorId)} onBack={() => setSelectedProduct(null)} onVendor={showVendor} />
        ) : vendor ? (
          <VendorProfile vendor={vendor} onBack={() => setSelectedVendor(null)} onProduct={showProduct} onVendor={showVendor} />
        ) : page === "home" ? (
          <HomePage onExplore={() => { setCategory("all"); navigate("market"); }} onSell={() => navigate("sell")} onCategory={filterCategory} onProduct={showProduct} onVendor={showVendor} onAllVendors={() => navigate("vendors")} />
        ) : page === "market" ? (
          <MarketPage search={search} onSearch={setSearch} category={category} onCategory={setCategory} onProduct={showProduct} onVendor={showVendor} />
        ) : page === "vendors" ? (
          <VendorsPage onVendor={showVendor} />
        ) : page === "sell" ? (
          <SellerPage />
        ) : page === "dashboard" ? (
          <DashboardPage navigate={navigate} onProduct={showProduct} onVendor={showVendor} />
        ) : page === "cart" ? (
          <CartPage />
        ) : (
          <section className="section container"><div className="page-intro"><span className="eyebrow">ATIK OU RENMEN</span><h1>Favori mwen yo</h1><p>Pwodui ou te sove yo ap parèt la.</p></div><ProductGrid products={products.filter((item) => favorites.includes(item.id))} vendors={vendors} onProduct={showProduct} onVendor={showVendor} /></section>
        )}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
