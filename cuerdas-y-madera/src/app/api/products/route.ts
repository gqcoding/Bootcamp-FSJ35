import { NextResponse } from "next/server";
import { ProductService } from "@/application/product-service";
import { InMemoryProductRepository } from "@/infrastructure/in-memory-product-repository";

const productService = new ProductService(new InMemoryProductRepository());

export async function GET() {
  try {
    const products = await productService.listProducts();
    return NextResponse.json({ data: products });
  } catch {
    return NextResponse.json({ error: "No fue posible cargar el catálogo." }, { status: 500 });
  }
}
