export interface ProductRepository {
  getProductById(id): Promise<{ id: string; price: number } | null>;
}
