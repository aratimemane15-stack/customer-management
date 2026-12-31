
export interface InvoiceItemModel {
  productId: number;
  quantity: number;
}

export interface InvoiceFormModel {
  customerId: number;
  invoiceDate: string;
  invoiceItems: InvoiceItemModel[];
  totalAmount: number;
}

export interface InvoiceProductModel {
  productId: number;
  productName: string;
  rate: number;
  gst: number;
  stockQuantity: number;
}
