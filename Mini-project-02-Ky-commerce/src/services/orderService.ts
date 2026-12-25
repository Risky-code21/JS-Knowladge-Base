import type { Order, OrderStatus } from "../types/order";

const KEY = "ky-commerce-orders";

function isOrderLike(item: unknown): item is Order {
  return (
    typeof item === "object" &&
    item !== null &&
    "id" in item &&
    typeof item.id === "string" &&
    "status" in item &&
    (item.status === "pending" || item.status === "success")
  );
}

export const orderService = {
  getAllOrders(): Order[] {
    try {
      const rawData = localStorage.getItem(KEY);
      if (!rawData) return [];

      const parsedData: unknown = JSON.parse(rawData);

      if (Array.isArray(parsedData) && parsedData.every(isOrderLike)) {
        return parsedData;
      }

      return [];
    } catch (error) {
      console.error("Gagal membaca daftar pesanan:", error);
      return [];
    }
  },

  saveOrders(orders: Order[]): void {
    try {
      if (!Array.isArray(orders)) {
        throw new Error("Data pesanan yang disimpan harus berupa array");
      }

      const serializedData = JSON.stringify(orders);
      localStorage.setItem(KEY, serializedData);
    } catch (error) {
      console.error("Gagal menyimpan daftar pesanan:", error);
    }
  },

  createOrder(newOrder: Order): Order[] {
    const currentOrders = orderService.getAllOrders();
    // Pesanan terbaru ditaruh di paling atas agar langsung terlihat di /orders
    const updatedOrders = [newOrder, ...currentOrders];
    orderService.saveOrders(updatedOrders);
    return updatedOrders;
  },

  getOrderById(id: string): Order | null {
    if (!id) return null;
    const orders = orderService.getAllOrders();
    return orders.find((order) => order.id === id) ?? null;
  },

  updateOrderStatus(id: string, status: OrderStatus): Order[] {
    const currentOrders = orderService.getAllOrders();
    const updatedOrders = currentOrders.map((order) =>
      order.id === id ? { ...order, status } : order,
    );

    orderService.saveOrders(updatedOrders);
    return updatedOrders;
  },

  clearOrders(): void {
    try {
      localStorage.removeItem(KEY);
    } catch (error) {
      console.error("Gagal menghapus riwayat pesanan:", error);
    }
  },
};
