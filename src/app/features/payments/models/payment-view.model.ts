export interface PaymentView {
  paymentId: number;
  invoiceId: number;
  paymentDate: string;
  paymentAmount: number;
  paymentMode: string;
  description: string;
}