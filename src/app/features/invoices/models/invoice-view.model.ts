export interface InvoiceView {
  invoiceId: number;
  customerId: number;
  customerName?: string;
  invoiceDate: string;
  totalAmount: number;
  paidAmount?: number;
  remainingAmount?: number;
  status?: string;
}