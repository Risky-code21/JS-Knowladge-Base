import { useRef, useState } from "react";
import Input from "./Input";

export default function Form() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // Penggunaan ref untuk melakukan manipulasi yang tidak membutuhkan siklus render ulang react
  const inputName = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    alert(`${message} dari ${name}`);

    setName("");
    setMessage("");

    inputName.current.focus();
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Cara meneruskan ref menggunakan prop, agar bisa digunakan didalam component */}
      <Input ref={inputName} name={name} setName={setName} />

      <div>
        <label htmlFor="input-message">Masukan pesan</label>
        <textarea
          id="input-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        ></textarea>
      </div>

      <button type="submit">Kirim pesannya</button>
    </form>
  );
}
