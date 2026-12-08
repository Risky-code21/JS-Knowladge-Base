// Membuat helper formater currency
export const formatCurrency = (amount: number): string => {
  // Memanggil methode dari object Intl untuk membantu membuat sistem fungsional helper
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
};
