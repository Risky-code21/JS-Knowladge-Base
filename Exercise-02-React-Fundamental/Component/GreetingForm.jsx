export default function GreetingForm() {
  function handleClickEffect(e) {
    e.preventDefault();
    const inputElement = document.getElementById('greeting-input');
    const outputElement = document.getElementById('greeting-output');
    outputElement.textContent = inputElement.value ? inputElement.value : 'Halooo!';
  }

  return (
    <form>
      <p>Pesan mu disampaikan disini: <span style={{ fontWeight: 'bold' }} id="greeting-output">Halooo!</span></p>
      <input id="greeting-input" placeholder="Masukkan salammu di sini..."></input>
      <button onClick={handleClickEffect}>Ucapkan salammu!</button>
    </form>
  )
}