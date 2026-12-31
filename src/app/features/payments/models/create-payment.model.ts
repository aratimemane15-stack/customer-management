export interface CreatePaymentModel {
  invoiceId: number;
  paymentDate: string;
  paymentAmount: number;
  paymentMode: string;
  description: string;
}