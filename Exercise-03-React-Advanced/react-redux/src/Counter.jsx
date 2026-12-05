import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  getCounter,
  getDoubleCounter,
  increment,
} from "./counterSlice";

export default function CounterApp() {
  // Kesimpulannya (untuk saat ini), kita harus tetap mendefinisikan insial state awal pada setiap component yang ada, untuk jaga-jaga dependensi state yang ada di component tersebut, karena jika kita tidak mendefinisikan initial state awal pada component, maka akan terjadi error ketika kita mencoba untuk mengakses state yang belum didefinisikan.
  const counter = useSelector((state) => state.counter);
  const doubleCounter = useSelector(getDoubleCounter);
  const customCounter = useSelector((state) => getCounter(state, 3));

  const dispatch = useDispatch();

  return (
    <div>
      <h1>Counter: {counter}</h1>
      <h1>Double Value: {doubleCounter}</h1>
      <h1>Custom Value: {customCounter}</h1>
      <button onClick={() => dispatch(increment(2))}>Increment</button>
      <button onClick={() => dispatch(decrement(2))}>Decrement</button>
    </div>
  );
}
