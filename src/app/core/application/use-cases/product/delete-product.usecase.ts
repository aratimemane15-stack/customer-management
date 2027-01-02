
import { Injectable } from '@angular/core';
import { ProductRepository } from '../../../domain/repositories/product.repository';

@Injectable({
  providedIn: 'root'
})
export class DeleteProductUseCase {

  constructor(private repository: ProductRepository) {}

  execute(id: number) {
    return this.repository.delete(id);
  }
}
