import { Product } from '../../domain/entities/product.entity';
import { ProductResponseDto } from '../dto/product/product-response.dto';

export class ProductMapper {

  static toDomain(dto: ProductResponseDto): Product {
    return {
      productId: dto.productId,
      productName: dto.productName,
      rate: dto.rate,
      gst: dto.gst,
      stockQuantity: dto.stockQuantity
    };
  }

  static toDomainList(dtos: ProductResponseDto[]): Product[] {
    return dtos.map(dto => this.toDomain(dto));
  }
}