import { BriefcaseBusiness, Flower2, Leaf, Palette, Shirt, Utensils } from "lucide-react";
import { categories } from "../../data/catalog";
import type { CategoryId } from "../../types";
import SectionHeading from "../ui/SectionHeading";

const icons = [Leaf, Shirt, BriefcaseBusiness, Palette, Flower2, Utensils];
// categories are ordered by popularity, so we can use the index to get the right icon for each category.
export default function CategoryGrid({ onChoose }: { onChoose: (id: CategoryId) => void }) {
  return (
    <section className="section container" id="categories">
      <SectionHeading title="Eksplore kategori yo" subtitle="Tout sa w bezwen, se la w ap jwenn li." />
      <div className="category-grid">
        {categories.map((category, index) => {
          const Icon = icons[index];
          return (
            <button key={category.id} className="category-card" onClick={() => onChoose(category.id)}>
              <img src={category.image} alt={category.title} loading="lazy" />
              <span className="category-label"><span style={{ background: category.color }}><Icon size={19} /></span><strong>{category.title}</strong></span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
