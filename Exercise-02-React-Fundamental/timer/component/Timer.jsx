import { useRef, useState } from "react";

export default function Timer() {
  const [start, setStart] = useState("");
  const [now, setNow] = useState("");
  const timer = useRef("");

  function handleStart() {
    setStart(Date.now());
    setNow(Date.now());

    timer.current = setInterval(() => {
      setNow(new Date().getTime());
    }, 1);
  }

  function handleStop() {
    clearInterval(timer.current);
  }

  return (
    <>
      <h1>Time: {now - start}</h1>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>End</button>
    </>
  );
}
