import { Globe, MessageCircle, ShieldCheck, Sprout, Smartphone } from "lucide-react";

const benefits = [
  { icon: MessageCircle, title: "Kontak dirèk", detail: "sou WhatsApp" },
  { icon: Smartphone, title: "Fasil", detail: "pou itilize" },
  { icon: Globe, title: "Ayiti ak", detail: "dyaspora a" },
  { icon: ShieldCheck, title: "Kontak klè", detail: "ak vandè yo" },
  { icon: Sprout, title: "Sipò", detail: "pou biznis lokal" },
];

export default function Benefits() {
  return (
    <section className="benefits-band"><div className="container benefits-grid">
      {benefits.map(({ icon: Icon, title, detail }) => (
        <div className="benefit" key={title}><Icon size={30} /><span><strong>{title}</strong><small>{detail}</small></span></div>
      ))}
    </div></section>
  );
}
