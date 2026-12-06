import { productRepository } from '@/src/products/repository/product.repository';

class ProductsService {
  private readonly productRepository = productRepository;

  async getProductById(productId: number) {
    return this.productRepository.getProductById(productId);
  }
}

export const productsService = new ProductsService();
