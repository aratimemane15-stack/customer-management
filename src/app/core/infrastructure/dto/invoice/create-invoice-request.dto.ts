export interface InvoiceProductRequestDto {
  productId: number;
  quantity: number;
}

export interface CreateInvoiceRequestDto {
  customerId: number;
  invoiceDate: string;
  totalAmount: number;
  products: InvoiceProductRequestDto[];
}