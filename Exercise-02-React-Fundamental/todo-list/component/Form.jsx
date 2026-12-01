import { useState } from "react";

export default function Form({ onSubmit }) {
  const [formData, setFormData] = useState("");

  function handleChange(event) {
    setFormData(event.target.value);
  }

  function handleClick(event) {
    event.preventDefault();
    onSubmit(formData);
    setFormData("");
  }

  return (
    <div>
      <h1>Set your activity</h1>
      <form>
        <input
          value={formData}
          onChange={(event) => handleChange(event)}
          placeholder="Enter the activity"
        ></input>

        <button onClick={handleClick}>Make your activity</button>
      </form>
    </div>
  );
}
