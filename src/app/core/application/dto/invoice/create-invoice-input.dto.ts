export interface InvoiceProductInputDto {
  productId: number;
  quantity: number;
}

export interface CreateInvoiceInputDto {
  customerId: number;
  invoiceDate: string;
  totalAmount: number;
  products: InvoiceProductInputDto[];
}