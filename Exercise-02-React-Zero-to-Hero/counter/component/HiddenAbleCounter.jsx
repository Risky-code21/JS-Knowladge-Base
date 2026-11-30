import { useState } from "react";
import Counter from "./Counter";

export function HiddenAbleCounter() {
  const [hidden, setHidden] = useState(false);

  function handleHidden(event) {
    return setHidden(event.target.checked);
  }

  return (
    <div>
      {/* Kondisi dimana kita akan benar benar menghilangkan component dari react DOM tree */}
      {/* Konsekuensinya, state aku hilang, karena perubahan tata letak elemen, dan state kehilangan referensi terhadap elemen tersebut */}
      {/* {!hidden && <Counter orderNum={3} />} */}

      {/* Mempertahankan state dengan cara menghilangkan satu component, lalu disaat component tersebut hilang, secara bersamaan kita ganti tata letak component yang hilang dengan component yang sama */}
      {!hidden ? <Counter orderNum={3} /> : <Counter orderNum={4} />}
      <label htmlFor="hiddenBtn">
        {hidden
          ? "Munculkan buttonnya lek!"
          : "Hilangkan saja buttonnya le, ga bener itu!"}
      </label>
      <input checked={hidden} type="checkbox" onChange={handleHidden}></input>
    </div>
  );
}
