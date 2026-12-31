import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ProductResponseDto } from '../dto/product/product-response.dto';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {

  private apiUrl =
    'https://dummyapis.ciitstudent.com/api/product';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ProductResponseDto[]> {
    return this.http.get<ProductResponseDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<ProductResponseDto> {
    return this.http.get<ProductResponseDto>(
      `${this.apiUrl}/${id}`
    );
  }

  delete(id: number): Observable<unknown> {
    return this.http.delete(
      `https://dummyapis.ciitstudent.com/api/Products/${id}`
    );
  }
}