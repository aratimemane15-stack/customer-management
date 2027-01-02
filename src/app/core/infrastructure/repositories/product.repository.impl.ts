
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

  override getAll(): Observable<Product[]> {
    return this.productApi.getAll().pipe(
      map(response => ProductMapper.toDomainList(response))
    );
  }

  override getById(id: number): Observable<Product> {
    return this.productApi.getById(id).pipe(
      map(response => ProductMapper.toDomain(response))
    );
  }

  override create(data: Product): Observable<Product> {
    return this.productApi.create(data).pipe(
      map(response => ProductMapper.toDomain(response))
    );
  }

  override update(
    id: number,
    data: Product
  ): Observable<unknown> {
    return this.productApi.update(id, data);
  }

  override delete(id: number): Observable<unknown> {
    return this.productApi.delete(id);
  }
}
