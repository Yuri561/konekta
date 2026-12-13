import { ArrowRight, Globe2, HeartHandshake, Rocket, Sprout, Store } from "lucide-react";

interface Props {
  onSell: () => void;
  onExplore: () => void;
}

export default function VisionSection({ onSell, onExplore }: Props) {
  return (
    <section className="vision-section">
      <div className="container vision-grid">
        <div className="vision-copy">
          <span className="vision-eyebrow"><Rocket size={16} /> YON LÒT JAN POU FÈ BIZNIS</span>
          <h2>Yon pon ant <em>Ayiti</em> ak <em>dyaspora a.</em></h2>
          <p>KONEKTA se plis pase yon sitwèb. Se yon pon ant moun, biznis, pwodui, sèvis ak opòtinite, pou yon Ayiti ki pi pwospè.</p>
          <div className="vision-actions">
            <button className="primary-button" onClick={onSell}>Fè biznis ou grandi <ArrowRight size={18}/></button>
            <button className="dashboard-outline" onClick={onExplore}>Dekouvri mache a</button>
          </div>
        </div>
        <div className="vision-features">
          <article><span className="vision-feature-icon blue"><Globe2 size={24}/></span><div><h3>Ayiti + dyaspora</h3><p>Fè plis moun dekouvri talan ak pwodui lakay.</p></div></article>
          <article><span className="vision-feature-icon orange"><Store size={24}/></span><div><h3>Bay ti biznis yo plas</h3><p>Chak antreprenè merite yon bèl vitrin sou entènèt.</p></div></article>
          <article><span className="vision-feature-icon green"><Sprout size={24}/></span><div><h3>Sipòte pwodiktè lokal</h3><p>Rapproche kiltivatè ak achtè ki bezwen pwodwi yo.</p></div></article>
          <article><span className="vision-feature-icon red"><HeartHandshake size={24}/></span><div><h3>Konekte dirèk</h3><p>Kliyan ak vandè ka pale sou WhatsApp san entèmedyè.</p></div></article>
        </div>
      </div>
      <div className="vision-footer">🇭🇹 <strong>Annou konekte ansanm pou yon pi bon avni!</strong></div>
    </section>
  );
}
