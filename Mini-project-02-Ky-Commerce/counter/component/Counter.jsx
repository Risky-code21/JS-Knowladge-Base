import { useState } from "react";

export default function Counter({ orderNum }) {
  const [countNum, setCount] = useState(0);
  // const [hidden, sethidden] = useState(false);

  // Fungsinya sama, tapi aku ingin membuat versi yang berbeda, ini digunakan saat kompleksitas function sudah lebih besar
  // function handleCount() {
  //   return () => setCount(() => countNum + 1);
  // }

  function handleCount() {
    return setCount(countNum + 1);
  }

  // Kita tidak dapat membuat state direset ulang, jika kita hanya menghilangkan elemen pemicunya saja tanpa menghilangkan component atau hide component secara langsung berdasarkan react tree yang ada, seperti contohnya pada file ini, aku gagal melakukan reset ulang state dari counter, karena aku hanya menyembunyikan button dan bukan menghilangkan counter component dari react tree
  // function handlehidden(event) {
  //   return sethidden(event.target.checked);
  // }

  return (
    <div>
      <p>Tolong ditekan sikit le, ini counter ke-{orderNum}</p>

      <button type="button" onClick={handleCount}>
        Tekan untuk tambah
      </button>

      <h4>Ini counter num nya lek: {countNum}</h4>

      <br></br>
      <br></br>
    </div>
  );
}
