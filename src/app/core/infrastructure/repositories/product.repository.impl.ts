import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import { Product } from '../../domain/entities/product.entity';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { ProductApiService } from '../api/product-api.service';
import { ProductMapper } from '../mappers/product.mapper';

@Injectable({
  providedIn: 'root'
})
export class ProductRepositoryImpl extends ProductRepository {

  constructor(private productApi: ProductApiService) {
    super();
  }

  getAll(): Observable<Product[]> {
    return this.productApi.getAll().pipe(
      map(response => ProductMapper.toDomainList(response))
    );
  }

  getById(id: number): Observable<Product> {
    return this.productApi.getById(id).pipe(
      map(response => ProductMapper.toDomain(response))
    );
  }

  delete(id: number): Observable<unknown> {
    return this.productApi.delete(id);
  }
}