
export interface InvoiceDetailsResponseDto {
  invoiceId: number;
  invoiceDate: string;
  customerId: number;
  totalAmount: number;

  customer: {
    customerId: number;
    customerName: string;
    emailAddress: string;
    mobileNumber: string;
    city: string;
  };

  tblInvoicePayments: {
    paymentId: number;
    invoiceId: number;
    paymentDate: string;
    paymentAmount: number;
    paymentMode: string;
    description: string;
  }[];

  tblInvoiceProducts: {
    invoiceProductId: number;
    invoiceId: number;
    productId: number;
    quantity: number;

    product: {
      productId: number;
      productName: string;
      rate: number;
      gst: number;
      stockQuantity: number;
    };
  }[];
}
