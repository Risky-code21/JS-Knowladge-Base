import { useParams } from "react-router";

export default function NotFound() {
  const params = useParams();

  return (
    <div>
      <div>Page Not Found</div>
      {/* Menggunakan star segments untuk mengambil parameter apapun, yang biasanya digunakan untuk relative URL ataupun URL yang tidak tersturktur untuk membuat fallbacknya agar tidak hanya menampilkan halaman blank kosong */}
      <p>
        Page searched: <span style={{ fontWeight: "bold" }}>{params["*"]}</span>
      </p>
    </div>
  );
}
