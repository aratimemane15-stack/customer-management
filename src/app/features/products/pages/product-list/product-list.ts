
import {
  Component,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { Product } from '../../../../core/domain/entities/product.entity';

import { GetProductsUseCase }
from '../../../../core/application/use-cases/get-products.usecase';

import { DeleteProductUseCase }
from '../../../../core/application/use-cases/product/delete-product.usecase';

import { ProductFormComponent }
from '../product-form/product-form';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    ProductFormComponent
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

  private readonly getProducts = inject(GetProductsUseCase);
  private readonly deleteProductUseCase = inject(DeleteProductUseCase);

  products = signal<Product[]>([]);

  loading = signal(false);
  deleting = signal(false);

  error = signal('');
  success = signal('');
  searchText = signal('');

  currentPage = signal(1);

  readonly pageSize = 10;

  // MODAL

  showProductModal = signal(false);
  selectedProductId = signal<number | null>(null);

  // SEARCH

  filteredProducts = computed(() => {

    const search = this.searchText()
      .toLowerCase()
      .trim();

    if (!search) {
      return this.products();
    }

    return this.products().filter(product =>

      (product.productName ?? '')
        .toLowerCase()
        .includes(search) ||

      String(product.productId).includes(search)

    );

  });

  // TOTAL PAGES

  totalPages = computed(() =>

    Math.max(
      1,
      Math.ceil(
        this.filteredProducts().length / this.pageSize
      )
    )

  );

  // PAGINATION

  paginatedProducts = computed(() => {

    const start =
      (this.currentPage() - 1) * this.pageSize;

    return this.filteredProducts().slice(
      start,
      start + this.pageSize
    );

  });

  // STATISTICS

  totalProducts = computed(() =>
    this.products().length
  );

  filteredCount = computed(() =>
    this.filteredProducts().length
  );

  // DISPLAY RANGE

  startRecord = computed(() => {

    if (this.filteredProducts().length === 0) {
      return 0;
    }

    return (this.currentPage() - 1) *
      this.pageSize + 1;

  });

  endRecord = computed(() =>

    Math.min(
      this.currentPage() * this.pageSize,
      this.filteredProducts().length
    )

  );

  ngOnInit(): void {
    this.loadProducts();
  }

  // LOAD PRODUCTS

  loadProducts(): void {

    this.loading.set(true);
    this.error.set('');

    this.getProducts.execute().subscribe({

      next: data => {

        this.products.set(data ?? []);

        this.currentPage.set(
          Math.min(this.currentPage(), this.totalPages())
        );

        this.loading.set(false);

      },

      error: err => {

        console.error('Get Products Error:', err);

        this.error.set(
          'Unable to load products. Please try again.'
        );

        this.loading.set(false);

      }

    });

  }

  // SEARCH

  onSearch(event: Event): void {

    const value =
      (event.target as HTMLInputElement).value;

    this.searchText.set(value);
    this.currentPage.set(1);

  }

  // ADD PRODUCT

  addProduct(): void {

    this.selectedProductId.set(null);
    this.showProductModal.set(true);

  }

  // EDIT PRODUCT

  editProduct(id: number): void {

    this.selectedProductId.set(id);
    this.showProductModal.set(true);

  }

  // CLOSE MODAL

  closeProductModal(): void {

    this.showProductModal.set(false);
    this.selectedProductId.set(null);

  }

  // PRODUCT SAVED

  onProductSaved(): void {

    this.closeProductModal();

    this.success.set(
      'Product saved successfully.'
    );

    this.loadProducts();

  }

  // DELETE PRODUCT

  delete(id: number): void {

    if (this.deleting()) {
      return;
    }

    const confirmed = confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmed) {
      return;
    }

    this.deleting.set(true);
    this.error.set('');
    this.success.set('');

    this.deleteProductUseCase.execute(id).subscribe({

      next: () => {

        this.deleting.set(false);

        this.success.set(
          'Product deleted successfully.'
        );

        this.loadProducts();

      },

      error: err => {

        console.error('Delete Product Error:', err);

        this.error.set(
          'Unable to delete product. Please try again.'
        );

        this.deleting.set(false);

      }

    });

  }

  // PREVIOUS PAGE

  previousPage(): void {

    this.currentPage.update(page =>
      Math.max(1, page - 1)
    );

  }

  // NEXT PAGE

  nextPage(): void {

    this.currentPage.update(page =>
      Math.min(this.totalPages(), page + 1)
    );

  }

}
