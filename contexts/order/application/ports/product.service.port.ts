export const PRODUCT_READ_SERVICE = Symbol('PRODUCT_READ_SERVICE');

export interface ProductServicePort {
  getProductPrice(productId: string): Promise<number | null>;
}
