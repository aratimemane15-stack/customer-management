import { InvoiceProductInputDto } from "./create-invoice-input.dto";
export interface UpdateInvoiceInputDto {
  invoiceId: number;
  customerId: number;
  invoiceDate: string;
  totalAmount: number;
  products: InvoiceProductInputDto[];
}