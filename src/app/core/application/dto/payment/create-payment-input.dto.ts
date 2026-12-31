export interface CreatePaymentInputDto {
  invoiceId: number;
  paymentDate: string;
  paymentAmount: number;
  paymentMode: string;
  description: string;
}