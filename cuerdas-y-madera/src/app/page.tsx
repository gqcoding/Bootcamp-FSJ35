"use client";

import { useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/domain/product";

const categories: Array<"Todos" | ProductCategory> = ["Todos", "Guitarras", "Bajos", "Teclados", "Percusión", "Accesorios"];
const branches = ["Todas las sucursales", "San Salvador", "Santa Ana", "San Miguel"];
const initialProducts: Product[] = [
  { id: "gtr-001", name: "Player Stratocaster", brand: "Fender", category: "Guitarras", price: 899, branch: "San Salvador", description: "Guitarra eléctrica versátil para escenario y estudio.", image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=900", featured: true },
  { id: "gtr-002", name: "Les Paul Standard", brand: "Gibson", category: "Guitarras", price: 2499, branch: "Santa Ana", description: "Cuerpo clásico con sustain cálido y potente.", image: "https://images.unsplash.com/photo-1550291652-6ea9114a47b1?w=900", featured: true },
  { id: "bas-001", name: "Jazz Bass", brand: "Fender", category: "Bajos", price: 1099, branch: "San Salvador", description: "Bajo de cuatro cuerdas con sonido definido.", image: "https://images.unsplash.com/photo-1628191010210-a59de7a1f3da?w=900", featured: true },
  { id: "key-001", name: "Digital Piano P-125", brand: "Yamaha", category: "Teclados", price: 699, branch: "San Miguel", description: "Piano digital compacto con respuesta natural.", image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=900", featured: false },
  { id: "drm-001", name: "Acoustic Drum Kit", brand: "Pearl", category: "Percusión", price: 1299, branch: "San Salvador", description: "Set acústico para práctica y presentaciones.", image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=900", featured: false },
  { id: "acc-001", name: "Studio Headphones", brand: "Audio-Technica", category: "Accesorios", price: 149, branch: "Santa Ana", description: "Audífonos de monitoreo para producción musical.", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900", featured: false }
];

const locations = [
  { name: "San Salvador", address: "Colonia Escalón, San Salvador", hours: "Lun–Sáb · 9:00 a. m. – 6:00 p. m." },
  { name: "Santa Ana", address: "Centro comercial, Santa Ana", hours: "Lun–Sáb · 9:00 a. m. – 5:30 p. m." },
  { name: "San Miguel", address: "Avenida Roosevelt, San Miguel", hours: "Lun–Sáb · 9:00 a. m. – 5:30 p. m." }
];

export default function HomePage() {
  const [products, setProducts] = useState(initialProducts);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [branch, setBranch] = useState("Todas las sucursales");
  const [selected, setSelected] = useState<Product | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesQuery = `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (category === "Todos" || product.category === category) && (branch === "Todas las sucursales" || product.branch === branch);
  }), [products, query, category, branch]);

  function deleteProduct(id: string) {
    setProducts((current) => current.filter((product) => product.id !== id));
    setNotice("Producto eliminado de la vista administrativa.");
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">C</span><span>CUERDAS <i>&</i> MADERA<small>INSTRUMENTOS MUSICALES</small></span></a>
        <nav><a href="#catalogo">Catálogo</a><a href="#nosotros">Nosotros</a><a href="#sucursales">Sucursales</a></nav>
        <button className="admin-link" onClick={() => setAdminOpen(!adminOpen)}>Administración ↗</button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">EL SONIDO DE LO QUE VIENE</span>
          <h1>Encuentra tu<br/><em>próximo sonido.</em></h1>
          <p>Instrumentos que inspiran. Herramientas para crear. Todo lo que necesitas para llevar tu música más lejos.</p>
          <a className="primary-button" href="#catalogo">Explorar instrumentos <span>↗</span></a>
          <div className="hero-note"><b>01 / 03</b><span>Curaduría para músicos, por músicos.</span></div>
        </div>
        <div className="hero-image"><div className="image-caption">HECHOS PARA HACER HISTORIA <span>EST. 2018</span></div></div>
      </section>

      <section className="intro" id="nosotros"><span className="eyebrow">MÁS QUE UNA TIENDA</span><p>Creemos que cada gran canción comienza con <em>el instrumento correcto.</em></p><span className="intro-side">CALIDAD · ASESORÍA · PASIÓN</span></section>

      <section className="catalog section-wrap" id="catalogo">
        <div className="section-heading"><div><span className="eyebrow">NUESTRA SELECCIÓN</span><h2>Encuentra tu instrumento.</h2></div><span className="result-count">{filteredProducts.length.toString().padStart(2,"0")} PRODUCTOS</span></div>
        <div className="filters">
          <input aria-label="Buscar instrumentos" placeholder="Buscar instrumento o marca..." value={query} onChange={(event) => setQuery(event.target.value)}/>
          <select aria-label="Filtrar por categoría" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filtrar por sucursal" value={branch} onChange={(event) => setBranch(event.target.value)}>{branches.map((item) => <option key={item}>{item}</option>)}</select>
        </div>
        <div className="product-grid">
          {filteredProducts.map((product, index) => <article className="product-card" key={product.id}>
            <button className="product-image" onClick={() => setSelected(product)} aria-label={`Ver ${product.name}`} style={{backgroundImage:`url("${product.image}")`}}><span>{product.featured ? "SELECCIÓN CM" : product.category.toUpperCase()}</span><b>↗</b></button>
            <div className="product-meta"><span>{product.brand}</span><span>{product.branch}</span></div>
            <button className="product-title" onClick={() => setSelected(product)}>{product.name}</button>
            <div className="product-bottom"><strong>${product.price.toLocaleString("en-US")}</strong><button onClick={() => setSelected(product)}>Ver detalle +</button></div>
          </article>)}
        </div>
        {filteredProducts.length === 0 && <p className="empty-state">No encontramos instrumentos con esos filtros. Prueba otra búsqueda.</p>}
      </section>

      <section className="manifesto"><span className="eyebrow">TU MÚSICA. TUS REGLAS.</span><h2>El instrumento no hace al músico.<br/><em>Pero puede cambiarlo todo.</em></h2><a href="#sucursales">Visítanos y encuentra el tuyo ↗</a></section>

      <section className="branches section-wrap" id="sucursales"><div className="section-heading"><div><span className="eyebrow">CERCA DE TI</span><h2>Ven a conocernos.</h2></div><span className="result-count">EL SALVADOR</span></div><div className="branch-grid">{locations.map((location) => <article className="branch-card" key={location.name}><span className="eyebrow">CUERDAS & MADERA</span><h3>{location.name}</h3><p>{location.address}</p><small>{location.hours}</small><a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address + ", El Salvador")}`}>Cómo llegar ↗</a></article>)}</div></section>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">C</span><span>CUERDAS <i>&</i> MADERA<small>INSTRUMENTOS MUSICALES</small></span></a><span>HECHO PARA QUIENES VIVEN LA MÚSICA.</span><span>© 2026 CUERDAS & MADERA</span></footer>

      {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}>×</button><div className="modal-photo" style={{backgroundImage:`url("${selected.image}")`}}/><div className="modal-copy"><span className="eyebrow">{selected.brand} · {selected.category}</span><h2 id="modal-title">{selected.name}</h2><p>{selected.description}</p><strong>${selected.price.toLocaleString("en-US")}</strong><small>Disponible en {selected.branch}</small><a className="primary-button" href={`https://wa.me/?text=${encodeURIComponent("Hola, me interesa " + selected.name)}`} target="_blank" rel="noreferrer">Consultar disponibilidad ↗</a></div></section></div>}

      {adminOpen && <aside className="admin-panel"><div className="admin-head"><div><span className="eyebrow">CM / BACK OFFICE</span><h2>Administración</h2></div><button onClick={() => setAdminOpen(false)}>×</button></div><p className="admin-warning">Modo demostración: los cambios solo viven en esta sesión del navegador.</p><div className="admin-stats"><div><b>{products.length}</b><span>PRODUCTOS</span></div><div><b>{locations.length}</b><span>SUCURSALES</span></div></div>{notice && <p className="notice">{notice}</p>}<h3>Inventario de productos</h3>{products.map((product) => <div className="admin-row" key={product.id}><span><b>{product.name}</b><small>{product.brand} · ${product.price}</small></span><button onClick={() => deleteProduct(product.id)}>Eliminar</button></div>)}</aside>}
    </main>
  );
}
