
import { Injectable } from '@angular/core';
import { Product } from '../../../domain/entities/product.entity';
import { ProductRepository } from '../../../domain/repositories/product.repository';

@Injectable({
  providedIn: 'root'
})
export class UpdateProductUseCase {

  constructor(private repository: ProductRepository) {}

  execute(id: number, data: Product) {
    return this.repository.update(id, data);
  }
}
