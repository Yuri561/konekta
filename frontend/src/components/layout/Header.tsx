import InstallAppButton from "../pwa/InstallAppButton";
import type { AuthMode } from "../auth/AuthModal";
import { useState } from "react";
import { Heart, LayoutDashboard, Menu, Search, ShoppingBag, X } from "lucide-react";
import brandLogo from "../../assets/logo-reference.webp";
import type { Page } from "../../types";
import { useMarketplace } from "../../context/MarketplaceContext";

interface Props {
  onAuth: (mode: AuthMode) => void;
  page: Page;
  navigate: (page: Page) => void;
  search: string;
  onSearch: (value: string) => void;
}

const links: { page: Page; name: string }[] = [
  { page: "home", name: "Kay" },
  { page: "market", name: "Mache" },
  { page: "vendors", name: "Biznis yo" },
  { page: "sell", name: "Vann sou KONEKTA" },
  { page: "dashboard", name: "Dashboard" },
];

export default function Header({ page, navigate, search, onSearch, onAuth }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { favorites, cart } = useMarketplace();
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  function go(nextPage: Page) {
    navigate(nextPage);
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="logo-button" aria-label="KONEKTA kay" onClick={() => go("home")}>
          <img src={brandLogo} alt="KONEKTA" />
        </button>

        <nav className="desktop-nav" aria-label="Navigasyon prensipal">
          {links.map((link) => (
            <button key={link.page} className={page === link.page ? "active" : ""} onClick={() => go(link.page)}>
              {link.name}
            </button>
          ))}
        </nav>

        <form className="header-search" onSubmit={(event) => { event.preventDefault(); go("market"); }}>
          <Search size={18} />
          <input aria-label="Chèche" placeholder="Chèche pwodwi oswa vandè..." value={search} onChange={(event) => onSearch(event.target.value)} />
          <button aria-label="Lanse rechèch" type="submit"><Search size={18} /></button>
        </form>

        <div className="header-actions">
          <InstallAppButton />
          <button className="header-auth" onClick={() => onAuth("login")}>Konekte</button>
          <button className="header-auth header-register" onClick={() => onAuth("register")}>Enskri</button>
          <button className="icon-button desktop-icon" onClick={() => go("favorites")} aria-label="Favori">
            <Heart size={21} />{favorites.length > 0 && <b>{favorites.length}</b>}
          </button>
          <button className="icon-button" onClick={() => go("cart")} aria-label="Panye">
            <ShoppingBag size={21} />{cartCount > 0 && <b>{cartCount}</b>}
          </button>
          <button className="primary-button small desktop-join" onClick={() => go("dashboard")}><LayoutDashboard size={16} /> Dashboard</button>
          <button className="icon-button menu-toggle" aria-label="Ouvri meni" onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-menu" aria-label="Navigasyon mobil">
          {links.map((link) => <button key={link.page} onClick={() => go(link.page)}>{link.name}</button>)}
          <button onClick={() => { setMenuOpen(false); onAuth("login"); }}>Konekte</button>
          <button onClick={() => { setMenuOpen(false); onAuth("register"); }}>Enskri</button>
          <button onClick={() => go("favorites")}>Favori ({favorites.length})</button>
          <button onClick={() => go("cart")}>Panye ({cartCount})</button>
        </nav>
      )}
    </header>
  );
}
