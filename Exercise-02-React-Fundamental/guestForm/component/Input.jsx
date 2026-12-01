export default function Input({ ref, name, setName }) {
  return (
    <div>
      <label htmlFor="input-name">Masukan nama</label>
      <input
        ref={ref}
        id="input-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      ></input>
    </div>
  );
}
