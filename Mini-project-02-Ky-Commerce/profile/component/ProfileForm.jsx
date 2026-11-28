export default function ProfileForm({ name, setName }) {
  function handleChange(event) {
    setName(event.target.value);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label htmlFor="inputName">Input nama bro!</label>
      <input
        id="inputName"
        value={name}
        onChange={(event) => handleChange(event)}
      ></input>
    </div>
  );
}
