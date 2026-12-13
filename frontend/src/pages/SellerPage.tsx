import { Camera, CheckCircle2, ImagePlus, Pencil, Plus, Store, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { categories } from "../data/catalog";
import type { CategoryId, Product, Vendor } from "../types";
import { imageToDataUrl } from "../utils/images";
import { formatMoney } from "../utils/whatsapp";
import SectionHeading from "../components/ui/SectionHeading";

const emptyProduct = { name: "", price: "", description: "", category: "agriculture" as CategoryId, images: [] as string[] };

export default function SellerPage() {
  const { vendors, products, myVendorId, saveVendor, saveProduct, deleteProduct } = useMarketplace();
  const currentVendor = vendors.find((item) => item.id === myVendorId);
  const [name, setName] = useState(currentVendor?.name ?? "");
  const [location, setLocation] = useState(currentVendor?.location ?? "");
  const [phone, setPhone] = useState(currentVendor?.phone ?? "");
  const [description, setDescription] = useState(currentVendor?.description ?? "");
  const [category, setCategory] = useState<CategoryId>(currentVendor?.category ?? "agriculture");
  const [avatar, setAvatar] = useState(currentVendor?.avatar ?? "");
  const [cover, setCover] = useState(currentVendor?.cover ?? "");
  const [saved, setSaved] = useState(false);
  const [productData, setProductData] = useState(emptyProduct);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const myProducts = products.filter((item) => item.vendorId === myVendorId);

  async function upload(file: File | undefined, onReady: (value: string) => void) {
    if (!file) return;
    setError("");
    try { onReady(await imageToDataUrl(file)); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Foto a pa mache."); }
  }

  function handleSaveVendor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !location.trim()) { setError("Antre non biznis la ak kote li ye."); return; }
    const id = myVendorId || `vendor-${Date.now()}`;
    const vendor: Vendor = {
      id,
      name: name.trim(),
      location: location.trim(),
      phone: phone.trim(),
      description: description.trim(),
      category,
      avatar: avatar || categories.find((item) => item.id === category)!.image,
      cover: cover || categories.find((item) => item.id === category)!.image,
    };
    saveVendor(vendor);
    setSaved(true);
    setError("");
  }

  function handleSaveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!myVendorId) { setError("Sove pwofil biznis ou anvan."); return; }
    if (!productData.name.trim() || !Number.isFinite(Number(productData.price)) || Number(productData.price) <= 0 || productData.images.length === 0) {
      setError("Antre non, pri, ak omwen yon foto pou pwodui a."); return;
    }
    const product: Product = {
      id: editingId ?? `product-${Date.now()}`,
      name: productData.name.trim(),
      price: Number(productData.price),
      description: productData.description.trim(),
      category: productData.category,
      vendorId: myVendorId,
      images: productData.images,
      createdAt: Date.now(),
    };
    saveProduct(product);
    setEditingId(null);
    setProductData(emptyProduct);
    setError("");
  }

  function beginEditing(product: Product) {
    setEditingId(product.id);
    setProductData({ name: product.name, price: String(product.price), description: product.description, category: product.category, images: product.images });
    document.getElementById("product-editor")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="section container seller-page">
      <div className="page-intro"><span className="eyebrow">ESPAS VANDÈ</span><h1>Fè biznis ou grandi sou KONEKTA</h1><p>Kreye pwofil ou, mete foto pwodui w, epi resevwa kesyon kliyan sou WhatsApp.</p></div>
      <div className="demo-notice"><CheckCircle2 size={20} /> Mòd demonstrasyon: done ou rete nan navigatè sa a sèlman. Pou yon vrè mache piblik, n ap bezwen konekte yon backend ak koneksyon sekirize.</div>
      {error && <div role="alert" className="form-error">{error}</div>}
      <div className="seller-layout">
        <form className="seller-panel" onSubmit={handleSaveVendor}>
          <SectionHeading title="Pwofil biznis mwen" subtitle="Bay kliyan yo yon rezon pou yo fè w konfyans." />
          <div className="form-grid">
            <label>Non biznis la<input required value={name} onChange={(event) => { setName(event.target.value); setSaved(false); }} placeholder="Egzanp: Lakou Kreyatif" /></label>
            <label>Vil / Depatman<input required value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Egzanp: Jakmèl, Sidès" /></label>
            <label>Nimewo WhatsApp (ak endikatif peyi)<input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+509XXXXXXXX" /></label>
            <label>Kategori prensipal<select value={category} onChange={(event) => setCategory(event.target.value as CategoryId)}>{categories.map((item) => <option value={item.id} key={item.id}>{item.title}</option>)}</select></label>
          </div>
          <label>Deskripsyon biznis la<textarea rows={3} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Kisa ou vann oswa ki sèvis ou ofri?" /></label>
          <div className="upload-grid">
            <label className="upload-box"><Camera size={25} /><strong>Foto pwofil</strong><small>Chwazi nan galri w</small><input type="file" accept="image/*" onChange={(event) => { void upload(event.target.files?.[0], setAvatar); }} /></label>
            <label className="upload-box"><ImagePlus size={25} /><strong>Foto kouvèti</strong><small>Jaden, biznis, oswa pwodwi w</small><input type="file" accept="image/*" onChange={(event) => { void upload(event.target.files?.[0], setCover); }} /></label>
          </div>
          {(avatar || cover) && <div className="upload-preview">{avatar && <img src={avatar} alt="Foto pwofil" />}{cover && <img src={cover} alt="Kouvèti" />}</div>}
          <button className="primary-button" type="submit"><Store size={18} /> {saved ? "Pwofil sove!" : "Sove pwofil biznis"}</button>
        </form>
        <div className="seller-side-panel"><Store size={32} /><h3>Yon bèl pwofil, plis opòtinite.</h3><p>Ajoute bon foto, yon deskripsyon klè, pri, epi nimewo WhatsApp ou avèk endikatif peyi a pou kliyan yo ka kontakte w.</p><span>Ayiti ak dyaspora a — ansanm!</span></div>
      </div>

      {myVendorId && (
        <>
          <form className="seller-panel product-editor" id="product-editor" onSubmit={handleSaveProduct}>
            <SectionHeading title={editingId ? "Modifye pwodui a" : "Ajoute yon nouvo pwodui"} subtitle="Foto klè ak enfòmasyon egzak fè kliyan yo pi alèz." />
            <div className="form-grid">
              <label>Non pwodui oswa sèvis<input required value={productData.name} onChange={(event) => setProductData((value) => ({ ...value, name: event.target.value }))} placeholder="Egzanp: Kafe natif" /></label>
              <label>Pri an USD<input required type="number" min="0.01" step="0.01" value={productData.price} onChange={(event) => setProductData((value) => ({ ...value, price: event.target.value }))} /></label>
              <label>Kategori<select value={productData.category} onChange={(event) => setProductData((value) => ({ ...value, category: event.target.value as CategoryId }))}>{categories.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
            </div>
            <label>Deskripsyon<textarea rows={3} value={productData.description} onChange={(event) => setProductData((value) => ({ ...value, description: event.target.value }))} /></label>
            <label className="upload-box product-image-upload"><ImagePlus size={26} /><strong>Ajoute foto nan galri a oswa kamera a</strong><small>Jiska 4 foto. Sou telefòn ou ka chwazi pran foto.</small><input type="file" accept="image/*" multiple onChange={(event) => { const files = Array.from(event.target.files ?? []); void Promise.all(files.slice(0, 4 - productData.images.length).map(imageToDataUrl)).then((images) => setProductData((value) => ({ ...value, images: [...value.images, ...images].slice(0, 4) }))).catch(() => setError("Gen yon pwoblèm ak foto yo.")); event.target.value = ""; }} /></label>
            <div className="uploaded-images">{productData.images.map((image, index) => <div key={index}><img src={image} alt={`Foto ${index + 1}`} /><button type="button" aria-label="Retire foto" onClick={() => setProductData((value) => ({ ...value, images: value.images.filter((_, position) => position !== index) }))}><Trash2 size={16} /></button></div>)}</div>
            <div className="form-actions"><button className="primary-button" type="submit"><Plus size={18} /> {editingId ? "Anrejistre chanjman" : "Pibliye pwodui"}</button>{editingId && <button type="button" className="secondary-button" onClick={() => { setEditingId(null); setProductData(emptyProduct); }}>Anile</button>}</div>
          </form>
          <div className="seller-products"><SectionHeading title="Pwodui mwen yo" subtitle={`${myProducts.length} pwodui nan boutik ou`} />
            <div className="seller-product-list">{myProducts.map((product) => <article key={product.id}><img src={product.images[0]} alt="" /><div><h3>{product.name}</h3><p>{formatMoney(product.price)}</p></div><button onClick={() => beginEditing(product)}><Pencil size={17} /> Modifye</button><button className="danger-link" onClick={() => { if (window.confirm("Efase pwodui sa a?")) deleteProduct(product.id); }}><Trash2 size={17} /> Efase</button></article>)}</div>
            {myProducts.length === 0 && <p>Ou poko gen okenn pwodui. Ajoute premye a!</p>}
          </div>
        </>
      )}
    </section>
  );
}
