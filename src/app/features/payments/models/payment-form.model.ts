export interface PaymentFormModel {
  invoiceId: number;
  paymentDate: string;
  paymentAmount: number | null;
  paymentMode: string;
  description: string;
}