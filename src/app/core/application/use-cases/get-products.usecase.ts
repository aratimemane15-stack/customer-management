import { Injectable } from '@angular/core';
import { ProductRepository } from '../../domain/repositories/product.repository';

@Injectable({
  providedIn: 'root'
})
export class GetProductsUseCase {

  constructor(private productRepository: ProductRepository) {}

  execute() {
    return this.productRepository.getAll();
  }
}