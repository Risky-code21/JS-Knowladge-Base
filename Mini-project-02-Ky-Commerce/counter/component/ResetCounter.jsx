import { useState } from "react";
import Counter from "./Counter";

export default function ResetCounter() {
  const [trigger, setTrigger] = useState(false);

  function handleChangeTrigger(event) {
    return setTrigger(event.target.checked);
  }

  return (
    <div>
      <h1>Tutor reset state didalam react 😹</h1>
      {/* Berdasarkan hierarki component */}
      {trigger ? (
        <div>
          <Counter orderNum={5} />
        </div>
      ) : (
        <section>
          <Counter orderNum={6} />
        </section>
      )}

      {/* Berdasarkan tata letak component */}
      {trigger ? <Counter orderNum={7} /> : <p>Hilang bjir 😹</p>}

      {/* Berdasarkan operator && */}
      {trigger && <Counter orderNum={8} />}
      {!trigger && <Counter orderNum={9} />}

      {/* Berdasarkan key */}
      {trigger ? (
        <Counter key="sigma1" orderNum={10} />
      ) : (
        <Counter key="sigma2" orderNum={11} />
      )}

      <br></br>

      <label htmlFor="triggerkan">Kasi trigger semuanya lek 😹!</label>
      <input
        type="checkbox"
        id="triggerkan"
        checked={trigger}
        onChange={handleChangeTrigger}
      ></input>
    </div>
  );
}
