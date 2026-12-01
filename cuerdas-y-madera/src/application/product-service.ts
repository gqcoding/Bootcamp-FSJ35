import { ProductNotFoundError, type Product, type ProductRepository } from "@/domain/product";

export class ProductService {
  constructor(private readonly repository: ProductRepository) {}

  async listProducts(): Promise<Product[]> {
    return this.repository.findAll();
  }

  async getProduct(id: string): Promise<Product> {
    const product = await this.repository.findById(id);
    if (!product) throw new ProductNotFoundError(id);
    return product;
  }
}
