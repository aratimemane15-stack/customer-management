
import { Injectable } from '@angular/core';
import { ProductRepository } from '../../../domain/repositories/product.repository';

@Injectable({
  providedIn: 'root'
})
export class GetProductByIdUseCase {

  constructor(private repository: ProductRepository) {}

  execute(id: number) {
    return this.repository.getById(id);
  }
}
