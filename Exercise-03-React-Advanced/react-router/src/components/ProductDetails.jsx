import { useParams } from "react-router";

export default function ProductDetails() {
  // Menggunakan useParams bawaan react-router pacakage
  // Digunakan untuk mengambil parameter yang dipassing di URL, seperti contohnya {id}
  const params = useParams();

  return (
    <div>
      <h2>Product Details</h2>
      <p>
        Ini adalah halaman product details, dengan kode:{" "}
        <span style={{ fontWeight: "bold" }}>{params.id}</span>
      </p>
      <p>
        Nama produk: <span style={{ fontWeight: "bold" }}>{params.name}</span>
      </p>
    </div>
  );
}
