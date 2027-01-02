
import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Product } from '../../../../core/domain/entities/product.entity';

import { CreateProductUseCase }
from '../../../../core/application/use-cases/product/create-product.usecase';

import { UpdateProductUseCase }
from '../../../../core/application/use-cases/product/update-product.usecase';

import { GetProductByIdUseCase }
from '../../../../core/application/use-cases/product/get-product-by-id.usecase';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductFormComponent implements OnInit {

  private readonly fb = inject(FormBuilder);

  private readonly createProduct = inject(CreateProductUseCase);
  private readonly updateProduct = inject(UpdateProductUseCase);
  private readonly getProductById = inject(GetProductByIdUseCase);

  @Input() productId: number | null = null;

  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  loading = false;
  saving = false;
  error = '';

  productForm = this.fb.group({

    productName: [
      '',
      [
        Validators.required,
        Validators.minLength(2)
      ]
    ],

    rate: [
      0,
      [
        Validators.required,
        Validators.min(0)
      ]
    ],

    gst: [
      0,
      [
        Validators.required,
        Validators.min(0)
      ]
    ],

    stockQuantity: [
      0,
      [
        Validators.required,
        Validators.min(0),
        Validators.pattern(/^\d+$/)
      ]
    ]

  });

  get isEditMode(): boolean {
    return this.productId !== null;
  }

  ngOnInit(): void {

    if (this.productId !== null) {
      this.loadProduct();
    }

  }

  // LOAD PRODUCT

  loadProduct(): void {

    if (this.productId === null) {
      return;
    }

    this.loading = true;
    this.error = '';

    this.getProductById.execute(this.productId).subscribe({

      next: (product: Product) => {

        this.productForm.patchValue({

          productName: product.productName,
          rate: product.rate,
          gst: product.gst,
          stockQuantity: product.stockQuantity

        });

        this.productForm.markAsPristine();

        this.loading = false;

      },

      error: err => {

        console.error('Get Product By ID Error:', err);

        this.error =
          'Unable to load product details. Please try again.';

        this.loading = false;

      }

    });

  }

  // SAVE PRODUCT

  saveProduct(): void {

    if (this.saving || this.loading) {
      return;
    }

    this.error = '';

    if (this.productForm.invalid) {

      this.productForm.markAllAsTouched();

      return;

    }

    const value = this.productForm.getRawValue();

    const payload: Product = {

      productId: this.productId ?? 0,

      productName: value.productName!.trim(),

      rate: Number(value.rate),

      gst: Number(value.gst),

      stockQuantity: Number(value.stockQuantity)

    };

    this.saving = true;

    const request = this.productId !== null

      ? this.updateProduct.execute(
          this.productId,
          payload
        )

      : this.createProduct.execute(payload);

    request.subscribe({

      next: () => {

        this.saving = false;
        this.saved.emit();

      },

      error: err => {

        console.error('Product Save Error:', err);

        this.error =
          'Unable to save product. Please try again.';

        this.saving = false;

      }

    });

  }

  // CANCEL

  cancel(): void {

    if (this.saving) {
      return;
    }

    this.cancelled.emit();

  }

}
