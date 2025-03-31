import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { increase, decrease, addNumber } from "../features/counter/counterSlice";
const Counter = () => {
  const { count } = useSelector((store) => store.counter);
  const dispatch = useDispatch();

  const [input, setInput] = useState("");

  const accValue = Number(input) || 0;

  const hundleAddNumber = () => {
    dispatch(addNumber(accValue));
    setInput("");
  };

  return (
    <>
      <h1>{count}</h1>
      <button type="button" onClick={() => dispatch(increase())}>
        Increase +
      </button>
      <button type="button" onClick={() => dispatch(decrease())}>
        Decrease -
      </button>

      <br />
      <br />

      <div>
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
        <br />
        <br />
        <button type="button" onClick={hundleAddNumber}>
          Add Number
        </button>
      </div>
    </>
  );
};

export default Counter;
