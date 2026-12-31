import {
  Payment,
  CreatePayment
} from '../../domain/entities/payment.entity';

import { PaymentResponseDto } from '../dto/payment/payment-response.dto';

import { CreatePaymentRequestDto } from '../dto/payment/create-payment-request.dto';

export class PaymentMapper {

  static toDomain(dto: PaymentResponseDto): Payment {
    return {
      paymentId: dto.paymentId,
      invoiceId: dto.invoiceId,
      paymentDate: dto.paymentDate,
      paymentAmount: dto.paymentAmount,
      paymentMode: dto.paymentMode,
      description: dto.description
    };
  }

  static toDomainList(
    dtos: PaymentResponseDto[]
  ): Payment[] {
    return dtos.map(dto => this.toDomain(dto));
  }

  static toCreateDto(
    payment: CreatePayment
  ): CreatePaymentRequestDto {
    return {
      invoiceId: payment.invoiceId,
      paymentDate: payment.paymentDate,
      paymentAmount: payment.paymentAmount,
      paymentMode: payment.paymentMode,
      description: payment.description
    };
  }
}