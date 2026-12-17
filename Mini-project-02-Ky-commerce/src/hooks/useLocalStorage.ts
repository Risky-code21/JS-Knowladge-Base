import { useEffect, useState } from "react";

export function useLocalStorage(key: string) {
  // Tetap dipanggil didalam function call untuk pertama kali
  // Function init dijalankan sekali pada render pertama element
  // Data, dan SetData bekerja selanjutnya untuk melakukan set data baru yang otmatis menghapus data init.
  const [data, setData] = useState<string | null>(() => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  });

  // Tetap dipanggil didalam function call untuk pertama kali
  // Tidak dijalankan langsung, tunggu dependensi dari param berubah
  useEffect(() => {
    try {
      setData(localStorage.getItem(key));
    } catch {
      setData(null);
    }
  }, [key]);

  // Tetap dipanggil didalam function call untuk pertama kali
  // Dijalankan ketika useState sudah diinit dengan nilai defaultnya
  return {
    data,
    exists: data !== null,
  };
}
