export default function ToolBar() {
  return (
    <div style={{ display: 'flex', gap: '10px', padding: '10px', borderRadius: '5px' }} onClick={() => alert('ini trigger dari parent element, yaitu: div')}>
      <button style={{ padding: '6px 10px', borderRadius: '10px', border: 'none', outline: 'none', backgroundColor: 'red', color: 'white' }} onClick={(e) => {
        // Kita bisa menambahkan propagation disini, untuk mennghindari pemicuan handle click yang dimiliki oleh parent element secara langsung
        e.stopPropagation();
        alert('ini trigger dari button help')}}>Tool bar help</button>

      <button style={{ padding: '6px 10px', borderRadius: '10px', border: 'none', outline: 'none', backgroundColor: 'blue', color: 'white' }} onClick={(e) => {
        e.stopPropagation();
        alert('ini trigger dari button hint')}}>Tool bar hint</button>
    </div>
  )
}