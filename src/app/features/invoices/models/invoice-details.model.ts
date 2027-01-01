
export interface InvoiceDetailsModel {

  invoiceId: number;
  invoiceDate: string;
  totalAmount: number;

  customer: {
    customerId: number;
    customerName: string;
    emailAddress: string;
    mobileNumber: string;
    city: string;
  };

  products: {
    invoiceProductId: number;
    productId: number;
    productName: string;
    quantity: number;
    rate: number;
    gst: number;
    amount: number;
    gstAmount: number;
    total: number;
  }[];

  payments: {
    paymentId: number;
    paymentDate: string;
    paymentAmount: number;
    paymentMode: string;
    description: string;
  }[];

  paidAmount: number;
  remainingAmount: number;

}
