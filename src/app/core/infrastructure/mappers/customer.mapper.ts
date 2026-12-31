import {
  Customer,
  CustomerData
} from '../../domain/entities/customer.entity';

import { CustomerResponseDto } from '../dto/customer/customer-response.dto';

import { CreateCustomerRequestDto } from '../dto/customer/create-customer-request.dto';

import { UpdateCustomerRequestDto } from '../dto/customer/update-customer-request.dto';

export class CustomerMapper {

  static toDomain(dto: CustomerResponseDto): Customer {
    return {
      customerId: dto.customerId,
      customerName: dto.customerName,
      emailAddress: dto.emailAddress,
      mobileNumber: dto.mobileNumber,
      city: dto.city
    };
  }

  static toDomainList(dtos: CustomerResponseDto[]): Customer[] {
    return dtos.map(dto => this.toDomain(dto));
  }

  static toCreateDto(
    customer: CustomerData
  ): CreateCustomerRequestDto {
    return {
      customerName: customer.customerName,
      emailAddress: customer.emailAddress,
      mobileNumber: customer.mobileNumber,
      city: customer.city
    };
  }

  static toUpdateDto(
    customer: CustomerData
  ): UpdateCustomerRequestDto {
    return {
      customerName: customer.customerName,
      emailAddress: customer.emailAddress,
      mobileNumber: customer.mobileNumber,
      city: customer.city
    };
  }
}