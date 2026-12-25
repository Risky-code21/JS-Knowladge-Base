import type { CartItem } from "./cart";

export type OrderStatus = "pending" | "success"; // union type

export type PaymentMethod = "bank_transfer" | "e_wallet" | "qris" | "cod"; // union type

// Type untuk dropshipping / kurir (semisalnya)
export interface ShippingInfo {
  recipientName: string;
  phoneNumber: string;
  fullAddress: string;
  city: string;
  postalCode: string;
}

export interface OrderItem {
  productId: string;
  productSlug: string;
  productName: string;
  productCategory: string;
  productImage: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  shipping: ShippingInfo;
  items: OrderItem[];
  totalItems: number;
  totalAmount: number;
}

// Helper untuk mengubah array CartItem dari CartContext menjadi OrderItem[] saat membuat pesanan
export function mapCartItemsToOrderItems(cartItems: CartItem[]): OrderItem[] {
  return cartItems.map((item) => ({
    productId: item.productId,
    productSlug: item.productSlug,
    productName: item.productName,
    productCategory: item.productCategory,
    productImage: item.productImage,
    unitPrice: item.productPrice,
    quantity: item.productQuantity,
    subtotal: item.productPrice * item.productQuantity,
  }));
}
