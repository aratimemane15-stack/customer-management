
import { Observable } from 'rxjs';
import { Product } from '../entities/product.entity';

export abstract class ProductRepository {

  abstract getAll(): Observable<Product[]>;

  abstract getById(id: number): Observable<Product>;

  abstract create(data: Product): Observable<Product>;

  abstract update(id: number, data: Product): Observable<unknown>;

  abstract delete(id: number): Observable<unknown>;
}
