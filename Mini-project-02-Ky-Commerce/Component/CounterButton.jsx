import { useState } from "react";

// Counter ini tidak akan  efektif dalam menggubah value yang ditampilkan secara langsung ke anatar muka pengguna, karena perubahan value tidak akan menyebabkan re rendering. Re rendering terjadi hanya jika value atau hal tertentu pada suatu element itu berubah.
// export default function CounterButton() {
//   let countingValue = 0;


//   return (
//     <>
//       <p>Ini adalah hasil counter:{countingValue}</p>
//       <button onClick={() => {
//         countingValue++;
//         alert(`ini adalah hasil counter: ${countingValue}`);
//       }}>Click me!</button>
//     </>
//   )
// }


export default function CounterButton() {
  let [countingValue, setCountingValue] = useState(0)

    return (
    <>
      <p>Ini adalah hasil counter:{countingValue}</p>
      <button onClick={() => {
        setCountingValue(countingValue + 1);
        alert(`ini adalah hasil counter: ${countingValue}`);
      }}>Click me!</button>
    </>
  )

}