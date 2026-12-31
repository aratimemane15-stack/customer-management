export interface PaymentResponseDto {
  paymentId: number;
  invoiceId: number;
  paymentDate: string;
  paymentAmount: number;
  paymentMode: string;
  description: string;
}