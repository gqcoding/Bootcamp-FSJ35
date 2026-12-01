export type ProductCategory = "Guitarras" | "Bajos" | "Teclados" | "Percusión" | "Accesorios";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  branch: string;
  description: string;
  image: string;
  featured: boolean;
}

export interface ProductRepository {
  findAll(): Promise<Product[]>;
  findById(id: string): Promise<Product | null>;
}

export class ProductNotFoundError extends Error {
  constructor(id: string) {
    super(`No se encontró el producto con identificador "${id}".`);
    this.name = "ProductNotFoundError";
  }
}
