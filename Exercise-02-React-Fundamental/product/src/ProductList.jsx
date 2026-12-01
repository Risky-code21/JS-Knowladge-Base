import { useEffect, useRef, useState } from "react";
import Product from "./Product";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const loaded = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchProduct() {
      try {
        const response = await fetch(
          "/product/public/product.json",
          // Memberikan boundry signal pada fetch, karena fetch tidak membawa boundry bawaan untuk melakukan cleanup
          {
            signal: controller.signal(),
          },
        );
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Gagal mengambil data produk:", error);
      } finally {
        console.log("loaded");
      }
    }

    if (loaded.current === false) {
      fetchProduct();
      loaded.current = true;
    }
    // Melakukan proses cleanup pada useEffect agar effect tidak menumpuk dimemori ketika effect baru dijalanakan saat proses render berikutnya
    // Konsep ini menurut ku hampir sama pada penerapan pembersihan async function didalam js konvensional, seperti: setInterval, setTimeOut dan sejenisnya, karena sama-sama harus menghilangkan refrensi function sekarang dari memori

    return () => {
      // Melakukan cleanup pada effect dan juga pada fetch untuk menghindari race condition
      controller.abort();
      console.info("Penghapusan useEffect untuk useEffect selanjutnya!");
    };
  }, []);
  /*
     Kita juga bisa menambahkan dependensi pada effect, agar kita bisa memanggil hook effect ini selama yang kita butuhkan
    - [] hanya akan memanggil action dari effect sekali pada tahap render pertama, tidak akan dipanggil lagi pada render berikutnya
    - empty dependencie, hook akan terus dipanggil ketika proses render ulang berlangsung
    [state] hook akan dipanggil ketika ada perubahan pada state tertentu
  */

  return (
    <div>
      <h1>Product list</h1>
      {products.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </div>
  );
}
