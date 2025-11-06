import { ACTIONS } from "../Reducer/todoReducer";

export default function TodoItem({ todo, dispatch }) {
  return (
    <div className="todo-item">
      <span
        onClick={() =>
          dispatch({ type: ACTIONS.TOGGLE_TODO, payload: { id: todo.id } })
        }
        className={todo.completed ? "completed" : ""}
      >
        {todo.text}
      </span>
      <button
        onClick={() =>
          dispatch({ type: ACTIONS.DELETE_TODO, payload: { id: todo.id } })
        }
      >
        Delete
      </button>
    </div>
  );
}
