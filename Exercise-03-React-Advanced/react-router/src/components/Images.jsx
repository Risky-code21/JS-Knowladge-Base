import { useParams } from "react-router";

export default function Images() {
  const params = useParams();

  return (
    <div>
      <h2>Images</h2>
      <p>Ini adalah halaman images</p>
      {/* Seperti melakukan searching gambar dan masih menggunakan gambar dari assets */}
      <img src={`/public/assets/${params["*"]}`} alt={params["*"]} />
    </div>
  );
}
