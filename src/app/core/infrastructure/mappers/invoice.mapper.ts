
import {
  Invoice,
  CreateInvoice
} from '../../domain/entities/invoice.entity';

import { InvoiceDetails } from '../../domain/entities/invoice-details.entity';

import { InvoiceResponseDto } from '../dto/invoice/invoice-response.dto';

import { InvoiceDetailsResponseDto } from '../dto/invoice/invoice-details-response.dto';

import { CreateInvoiceRequestDto } from '../dto/invoice/create-invoice-request.dto';

export class InvoiceMapper {

  // INVOICE LIST / BASIC DETAILS

  static toDomain(dto: InvoiceResponseDto): Invoice {
    return {
      invoiceId: dto.invoiceId,
      customerId: dto.customerId,
      invoiceDate: dto.invoiceDate,
      totalAmount: dto.totalAmount
    };
  }

  static toDomainList(
    dtos: InvoiceResponseDto[]
  ): Invoice[] {
    return dtos.map(dto => this.toDomain(dto));
  }

  // INVOICE DETAILS

  static detailsToDomain(
    dto: InvoiceDetailsResponseDto
  ): InvoiceDetails {

    return {
      invoiceId: dto.invoiceId,
      invoiceDate: dto.invoiceDate,
      customerId: dto.customerId,
      totalAmount: dto.totalAmount,

      customer: {
        customerId: dto.customer.customerId,
        customerName: dto.customer.customerName,
        emailAddress: dto.customer.emailAddress,
        mobileNumber: dto.customer.mobileNumber,
        city: dto.customer.city
      },

      payments: dto.tblInvoicePayments.map(payment => ({
        paymentId: payment.paymentId,
        invoiceId: payment.invoiceId,
        paymentDate: payment.paymentDate,
        paymentAmount: payment.paymentAmount,
        paymentMode: payment.paymentMode,
        description: payment.description
      })),

      products: dto.tblInvoiceProducts.map(item => ({
        invoiceProductId: item.invoiceProductId,
        invoiceId: item.invoiceId,
        productId: item.productId,
        quantity: item.quantity,

        product: {
          productId: item.product.productId,
          productName: item.product.productName,
          rate: item.product.rate,
          gst: item.product.gst,
          stockQuantity: item.product.stockQuantity
        }
      }))
    };
  }

  // CREATE INVOICE

  static toCreateDto(
    invoice: CreateInvoice
  ): CreateInvoiceRequestDto {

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
