import { useState, useRef } from "react";
import "./App.css";
import * as z from "zod";

function App() {
  const [count, setCount] = useState(0);
  const [max, setMax] = useState(3000);
  const [min, setMin] = useState(0);
  const [error, setError] = useState("");
  const inputPlusRef = useRef(null);
  const inputMinusRef = useRef(null);
  const inputMaxRef = useRef(null);
  const inputMinRef = useRef(null);

  const updateCount = (newCount) => {
    const schema = z.object({
      count: z
        .number()
        .min(min, { message: `El valor mínimo es ${min}` })
        .max(max, { message: `El valor máximo es ${max}` }),
    });

    const result = schema.safeParse({ count: newCount });

    if (result.success) {
      setCount(newCount);
      setError("");
    } else {
      setError(result.error?.errors?.[0]?.message || "Valor fuera de rango");
    }
  };

  const resetCount = () => {
    setCount(0);
  };

  const incrementCount = () => {
    updateCount(count + 1);
  };

  const decrementCount = () => {
    updateCount(count - 1);
  };

  const customIncrementCount = () => {
    updateCount(count + parseInt(inputPlusRef.current?.value || 0));
  };

  const customDecrementCount = () => {
    updateCount(count - parseInt(inputMinusRef.current?.value || 0));
  };

  const doubleCount = () => {
    updateCount(count * 2);
  };

  const tripleCount = () => {
    updateCount(count * 3);
  };

  const halfCount = () => {
    updateCount(count / 2);
  };

  const thirdCount = () => {
    updateCount(count / 3);
  };

  const handleResetRef = () => {
    resetCount();
    inputPlusRef.current.value = "";
    inputMinusRef.current.value = "";
    inputMaxRef.current.value = "";
    inputMinRef.current.value = "";
    setError("");
  };

  const setMaxLimit = () => {
    setMax(parseInt(inputMaxRef.current?.value));
  };

  const setMinLimit = () => {
    setMin(parseInt(inputMinRef.current?.value));
  };

  return (
    <>
      <div className="flex flex-row justify-center pt-40">
        <h1 className="py-4">Interactive</h1>
        <img src="/counter.png" alt="Interactive Counter App Logo" />
        <h1 className="py-4 pl-2">Counter</h1>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {error ? (
          <label className="col-span-3 text-red-600">{error}</label>
        ) : (
          <label className="col-span-3 text-2xl">Count is: {count}</label>
        )}

        <button onClick={incrementCount} className="text-2xl">
          +
        </button>
        <button onClick={decrementCount} className="text-2xl">
          -
        </button>
        <button onClick={handleResetRef} className="text-2xl">
          Reset
        </button>
        <div>
          <input
            className="text-sm h-15"
            type="number"
            placeholder="Custom Increment"
            ref={inputPlusRef}
          />
          <button onClick={customIncrementCount} className="text-sm h-15">
            +
          </button>
        </div>
        <div>
          <input
            className="text-sm h-15"
            type="number"
            placeholder="Custom Decrement"
            ref={inputMinusRef}
          />
          <button onClick={customDecrementCount} className="text-sm h-15">
            -
          </button>
        </div>
        <button className="text-2xl" onClick={doubleCount}>
          X2
        </button>
        <button className="text-2xl" onClick={tripleCount}>
          X3
        </button>
        <button className="text-2xl" onClick={halfCount}>
          /2
        </button>
        <button className="text-2xl" onClick={thirdCount}>
          /3
        </button>
        <div>
          <input
            className="text-sm h-15"
            type="number"
            placeholder="Max Limit Counter"
            ref={inputMaxRef}
          />
          <button onClick={setMaxLimit} className="text-sm h-15">
            +
          </button>
        </div>
        <div>
          <input
            className="text-sm h-15"
            type="number"
            placeholder="Min Limit Counter"
            ref={inputMinRef}
          />
          <button onClick={setMinLimit} className="text-sm h-15">
            -
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
