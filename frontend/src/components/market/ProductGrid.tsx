import type { Product, Vendor } from "../../types";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
  vendors: Vendor[];
  onProduct: (id: string) => void;
  onVendor: (id: string) => void;
}

export default function ProductGrid({ products, vendors, onProduct, onVendor }: Props) {
  if (products.length === 0) return <div className="empty-state">Nou pa jwenn pwodwi ki koresponn ak rechèch sa a.</div>;

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          vendor={vendors.find((vendor) => vendor.id === product.vendorId)}
          onProduct={onProduct}
          onVendor={onVendor}
        />
      ))}
    </div>
  );
}
