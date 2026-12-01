import { describe, expect, it } from "vitest";
import { ProductService } from "./product-service";
import type { Product, ProductRepository } from "@/domain/product";

const sample: Product = {
  id: "test-1", name: "Test Guitar", brand: "Demo", category: "Guitarras",
  price: 100, branch: "San Salvador", description: "Test instrument",
  image: "/guitar.jpg", featured: false
};

class FakeRepository implements ProductRepository {
  async findAll() { return [sample]; }
  async findById(id: string) { return id === sample.id ? sample : null; }
}

describe("ProductService", () => {
  const service = new ProductService(new FakeRepository());

  it("lists products", async () => {
    await expect(service.listProducts()).resolves.toEqual([sample]);
  });

  it("returns a product by id", async () => {
    await expect(service.getProduct("test-1")).resolves.toEqual(sample);
  });

  it("throws a domain error when the product does not exist", async () => {
    await expect(service.getProduct("missing")).rejects.toThrow('No se encontró el producto');
  });
});
