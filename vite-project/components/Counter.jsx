import React, { useReducer } from "react";

// Action constants
const INCREMENT = "INCREMENT";
const DECREMENT = "DECREMENT";
const RESET = "RESET";
const SET_VALUE = "SET_VALUE";

// Reducer function
function counterReducer(state, action) {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + 1 };
    case DECREMENT:
      return { count: state.count - 1 };
    case RESET:
      return { count: 0 };
    case SET_VALUE:
      return { count: action.payload };
    default:
      return state;
  }
}

export default function Counter() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <div style={styles.container}>
      <h2>Counter: {state.count}</h2>
      <div style={styles.buttons}>
        <button onClick={() => dispatch({ type: DECREMENT })}>-</button>
        <button onClick={() => dispatch({ type: INCREMENT })}>+</button>
        <button onClick={() => dispatch({ type: RESET })}>Reset</button>
      </div>

      <div style={styles.inputBox}>
        <input
          type="number"
          placeholder="Set value"
          onChange={(e) =>
            dispatch({ type: SET_VALUE, payload: Number(e.target.value) })
          }
        />
      </div>
    </div>
  );
}

// Simple CSS styling (no Tailwind)
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "sans-serif",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "10px",
  },
  inputBox: {
    marginTop: "20px",
  },
};
