import api from "./api";
import type { Product } from "../types/product";

class ProductService {
  async getProducts(): Promise<Product[]> {
    return api.get<Product[]>("/mock/products.json");
  }

  async getProductById(id: string): Promise<Product | undefined> {
    const products = await this.getProducts();
    return products.find((p) => p.id === id);
  }
}

export default new ProductService();
