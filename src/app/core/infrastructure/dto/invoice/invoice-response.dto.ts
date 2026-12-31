export interface InvoiceResponseDto {
  invoiceId: number;
  customerId: number;
  customerName: string;
  invoiceDate: string;
  totalAmount: number;
  remainingAmount: number;
  paidAmount: number;
  status: string;
}