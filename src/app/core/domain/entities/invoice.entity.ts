export interface Invoice {
  invoiceId: number;
  invoiceDate: string;
  customerId: number;
  totalAmount: number;
}

export interface InvoiceProduct {
  productId: number;
  quantity: number;
}

export interface CreateInvoice {
 
  customerId: number;
  invoiceDate: string;
  totalAmount: number;
  products: InvoiceProduct[];
}