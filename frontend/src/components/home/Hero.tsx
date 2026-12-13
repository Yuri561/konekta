import { ArrowRight, CheckCircle2, Globe2, Leaf, Palette, ShoppingCart, Store, Wrench } from "lucide-react";
import heroPeople from "../../assets/hero-people.jpg";
import { categories } from "../../data/catalog";
import type { CategoryId } from "../../types";

interface Props {
  onExplore: () => void;
  onSell: () => void;
  onCategory: (id: CategoryId) => void;
}

const icons = [Leaf, ShoppingCart, Wrench, Palette, Store, Globe2];

export default function Hero({ onExplore, onSell, onCategory }: Props) {
  return (
    <section className="hero">
      <div className="hero-decoration hero-decoration-left" />
      <div className="hero-decoration hero-decoration-right" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">🇭🇹 AYITI + DYASPORA · YON SÈL PLATFÒM</div>
          <h1>Yon gwo mache dijital pou <em>tout moun!</em></h1>
          <p className="hero-lead">Konekta se plis pase yon sitweb. Se yon pon ant moun, biznis, produi, sevis ak opotinite, pou on Ayiti ki pi pwospe.</p>
          <p className="hero-tagline">Konekte moun. Devlope biznis. Kreye opòtinite.</p>
          <div className="hero-mini-categories">
            {categories.map((category, index) => {
              const Icon = icons[index];
              return (
                <button key={category.id} className="hero-mini-category" onClick={() => onCategory(category.id)}>
                  <span style={{ background: category.color }}><Icon size={23} /></span>
                  <strong>{category.title}</strong>
                </button>
              );
            })}
          </div>
          <div className="hero-benefits">
            {["Kontak dirèk sou WhatsApp", "Platfòm fasil pou itilize", "Pou Ayiti ak dyaspora a"].map((benefit) => (
              <div key={benefit}><CheckCircle2 size={18} /> {benefit}</div>
            ))}
          </div>
          <div className="hero-buttons">
            <button className="primary-button" onClick={onExplore}>Eksplore kounye a <ArrowRight size={19} /></button>
            <button className="secondary-button" onClick={onSell}>Antre sou KONEKTA <Store size={18} /></button>
          </div>
        </div>
        <div className="hero-visual ">
          <div className="hero-visual-glow" />
          <img className="hero-visual-image" src={heroPeople} alt="Antreprenè, kiltivatè ak pwofesyonèl ayisyen avèk KONEKTA sou òdinatè ak telefòn" />
          <div className="hero-floating-note">Ayiti ak Dyaspora a,<br /><strong>ansanm sou menm platfòm!</strong></div>
          <span className="hero-dot one" /><span className="hero-dot two" />
        </div>
      </div>
    </section>
  );
}
