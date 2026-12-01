import type { Product, ProductRepository } from "@/domain/product";

const PRODUCTS: Product[] = [
  { id: "gtr-001", name: "Player Stratocaster", brand: "Fender", category: "Guitarras", price: 899, branch: "San Salvador", description: "Guitarra eléctrica versátil para escenario y estudio.", image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=900", featured: true },
  { id: "gtr-002", name: "Les Paul Standard", brand: "Gibson", category: "Guitarras", price: 2499, branch: "Santa Ana", description: "Cuerpo clásico con sustain cálido y potente.", image: "https://images.unsplash.com/photo-1550291652-6ea9114a47b1?w=900", featured: true },
  { id: "bas-001", name: "Jazz Bass", brand: "Fender", category: "Bajos", price: 1099, branch: "San Salvador", description: "Bajo de cuatro cuerdas con sonido definido.", image: "https://images.unsplash.com/photo-1628191010210-a59de7a1f3da?w=900", featured: true },
  { id: "key-001", name: "Digital Piano P-125", brand: "Yamaha", category: "Teclados", price: 699, branch: "San Miguel", description: "Piano digital compacto con respuesta natural.", image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=900", featured: false },
  { id: "drm-001", name: "Acoustic Drum Kit", brand: "Pearl", category: "Percusión", price: 1299, branch: "San Salvador", description: "Set acústico para práctica y presentaciones.", image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=900", featured: false },
  { id: "acc-001", name: "Studio Headphones", brand: "Audio-Technica", category: "Accesorios", price: 149, branch: "Santa Ana", description: "Audífonos de monitoreo para producción musical.", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900", featured: false }
];

export class InMemoryProductRepository implements ProductRepository {
  async findAll(): Promise<Product[]> {
    return PRODUCTS;
  }

  async findById(id: string): Promise<Product | null> {
    return PRODUCTS.find((product) => product.id === id) ?? null;
  }
}
