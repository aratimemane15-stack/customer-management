
import { Injectable } from '@angular/core';
import { Product } from '../../../domain/entities/product.entity';
import { ProductRepository } from '../../../domain/repositories/product.repository';

@Injectable({
  providedIn: 'root'
})
export class CreateProductUseCase {

  constructor(private repository: ProductRepository) {}

  execute(data: Product) {
    return this.repository.create(data);
  }
}
