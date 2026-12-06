import { type Product } from '@/src/generated/prisma/client';
import { prisma } from '@/src/database/prisma';

class ProductRepository {
  private readonly prisma = prisma;

  async getProductById(productId: number) {
    return await this.prisma.product.findUnique({
      where: { id: productId },
    });
  }
}

export const productRepository = new ProductRepository();
