import { useEffect, useState } from "react";

export default function useNetworkStatus() {
  // Selalu lakukan pengecekan pada object asing yang belum tentu ada 🚨
  const existNav = typeof navigator !== "undefined" ? navigator.onLine : true;

  // Untuk mendapatkan status online atau offline pertama kalinya
  const [isConnect, setConnect] = useState(existNav);

  // Untuk track jam perubahan status yang terjadi
  const [changedAt, setChangedAt] = useState(null);

  useEffect(() => {
    // Semua handle untuk change status harus dibuat didalam useEffect, agar tidak dibuat ulang ketika fase render selanjutnya (Khusus dependensi [])
    const handleOnline = () => {
      setConnect(true);
      setChangedAt(new Date());
    };
    const handleOffline = () => {
      setConnect(false);
      setChangedAt(new Date());
    };

    window.addEventListener("online", handleOnline);

    window.addEventListener("offline", handleOffline);

    // Cara membersihkan event listener, berbeda dengan cara membersihkan setInterval, dan setTimeOut!
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return { isConnect, changedAt };
}
