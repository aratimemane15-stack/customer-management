
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

import { ProductResponseDto } from '../dto/product/product-response.dto';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {

  private readonly apiUrl =
    'https://dummyapis.ciitstudent.com/api/product';

  private readonly deleteUrl =
    'https://dummyapis.ciitstudent.com/api/Products';

  constructor(private http: HttpClient) {}

  // GET ALL PRODUCTS
  getAll(): Observable<ProductResponseDto[]> {

    return this.http.get<ProductResponseDto[]>(
      this.apiUrl
    ).pipe(
      catchError(error => {
        console.error('GET Products Error:', error);
        return throwError(() => error);
      })
    );
  }

  // GET PRODUCT BY ID
  getById(id: number): Observable<ProductResponseDto> {

    return this.http.get<ProductResponseDto>(
      `${this.apiUrl}/${id}`
    ).pipe(
      catchError(error => {
        console.error('GET Product By ID Error:', error);
        return throwError(() => error);
      })
    );
  }

  // CREATE PRODUCT
  create(data: ProductResponseDto): Observable<ProductResponseDto> {

    const payload: ProductResponseDto = {
      productId: 0,
      productName: data.productName,
      rate: Number(data.rate),
      gst: Number(data.gst),
      stockQuantity: Number(data.stockQuantity)
    };

    console.log('CREATE PRODUCT REQUEST:', payload);

    return this.http.post<ProductResponseDto>(
      this.apiUrl,
      payload
    ).pipe(
      catchError(error => {
        console.error('CREATE PRODUCT STATUS:', error.status);
        console.error('CREATE PRODUCT RESPONSE:', error.error);

        return throwError(() => error);
      })
    );
  }

  // UPDATE PRODUCT
  update(
    id: number,
    data: ProductResponseDto
  ): Observable<unknown> {

    const payload: ProductResponseDto = {
      productId: id,
      productName: data.productName,
      rate: Number(data.rate),
      gst: Number(data.gst),
      stockQuantity: Number(data.stockQuantity)
    };

    console.log('UPDATE PRODUCT REQUEST:', payload);

    return this.http.put(
      `${this.apiUrl}/${id}`,
      payload
    ).pipe(
      catchError(error => {
        console.error('UPDATE PRODUCT STATUS:', error.status);
        console.error('UPDATE PRODUCT RESPONSE:', error.error);

        return throwError(() => error);
      })
    );
  }

  // DELETE PRODUCT
  delete(id: number): Observable<unknown> {

    console.log('DELETE PRODUCT ID:', id);

    return this.http.delete(
      `${this.deleteUrl}/${id}`
    ).pipe(
      catchError(error => {
        console.error('DELETE PRODUCT STATUS:', error.status);
        console.error('DELETE PRODUCT RESPONSE:', error.error);

        return throwError(() => error);
      })
    );
  }

}
