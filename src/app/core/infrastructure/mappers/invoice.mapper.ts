
import {
  Invoice,
  CreateInvoice
} from '../../domain/entities/invoice.entity';

import { InvoiceDetails } from '../../domain/entities/invoice-details.entity';

import { InvoiceResponseDto } from '../dto/invoice/invoice-response.dto';

import { InvoiceDetailsResponseDto } from '../dto/invoice/invoice-details-response.dto';

import { CreateInvoiceRequestDto } from '../dto/invoice/create-invoice-request.dto';

export class InvoiceMapper {

  static toDomain(dto: InvoiceResponseDto): Invoice {
    return {
      invoiceId: dto.invoiceId,
      customerId: dto.customerId,
      invoiceDate: dto.invoiceDate,
      totalAmount: dto.totalAmount
    };
  }

  static toDomainList(dtos: InvoiceResponseDto[]): Invoice[] {
    return (dtos ?? []).map(dto => this.toDomain(dto));
  }

  static detailsToDomain(dto: any): InvoiceDetails {

    if (!dto) {
      throw new Error('Invoice details response is empty');
    }

    const rawPayments = dto.payments ?? dto.tblInvoicePayments ?? [];
    const rawProducts = dto.products ?? dto.tblInvoiceProducts ?? [];

    return {
      invoiceId: dto.invoiceId,
      invoiceDate: dto.invoiceDate,
      customerId: dto.customerId,
      totalAmount: Number(dto.totalAmount ?? 0),

      customer: {
        customerId: dto.customer?.customerId ?? dto.customerId ?? 0,
        customerName: dto.customer?.customerName ?? '',
        emailAddress: dto.customer?.emailAddress ?? '',
        mobileNumber: dto.customer?.mobileNumber ?? '',
        city: dto.customer?.city ?? ''
      },

      payments: rawPayments.map((payment: any) => ({
        paymentId: payment.paymentId,
        invoiceId: payment.invoiceId ?? dto.invoiceId,
        paymentDate: payment.paymentDate,
        paymentAmount: Number(payment.paymentAmount ?? 0),
        paymentMode: payment.paymentMode ?? '',
        description: payment.description ?? ''
      })),

      products: rawProducts.map((item: any) => ({
        invoiceProductId: item.invoiceProductId,
        invoiceId: item.invoiceId ?? dto.invoiceId,
        productId: item.productId ?? item.product?.productId ?? 0,
        quantity: Number(item.quantity ?? 0),

        product: {
          productId: item.product?.productId ?? item.productId ?? 0,
          productName: item.product?.productName ?? '',
          rate: Number(item.product?.rate ?? 0),
          gst: Number(item.product?.gst ?? 0),
          stockQuantity: Number(item.product?.stockQuantity ?? 0)
        }
      }))
    };
  }

  static toCreateDto(invoice: CreateInvoice): CreateInvoiceRequestDto {
    return {
      customerId: invoice.customerId,
      invoiceDate: invoice.invoiceDate,
      totalAmount: invoice.totalAmount,
      products: invoice.products.map(product => ({
        productId: product.productId,
        quantity: product.quantity
      }))
    };
  }
}
