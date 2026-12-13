import { Instagram, Mail, MessageCircle, Store } from "lucide-react";
import brandLogo from "../../assets/logo-reference.webp";
import type { Page } from "../../types";

export default function Footer({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><img src={brandLogo} alt="KONEKTA" className="footer-logo" /><p>Konekte moun. Devlope biznis. Kreye opòtinite.</p><p>Ayiti ak dyaspora a, ansanm sou menm platfòm.</p></div>
        <div><h3>Lyen rapid</h3><button onClick={() => navigate("home")}>Kay</button><button onClick={() => navigate("market")}>Pwodui</button><button onClick={() => navigate("vendors")}>Vandè</button><button onClick={() => navigate("sell")}>Vann sou KONEKTA</button><button onClick={() => navigate("dashboard")}>Dashboard vandè</button></div>
        <div><h3>Kominote KONEKTA</h3><p><Store size={16} /> Yon espas pou antreprenè ak kliyan.</p><p><MessageCircle size={16} /> Kontakte vandè yo atravè pwofil yo.</p><p><Mail size={16} /> Kontak ofisyèl ap vini.</p></div>
        <div><h3>Swiv nou</h3><p><Instagram size={17} /> Rezo sosyal ofisyèl ap vini</p><div className="footer-chip">Fèt pou Ayiti 🇭🇹</div></div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} KONEKTA. Tout dwa rezève. · Pwototip frontend</div>
    </footer>
  );
}
