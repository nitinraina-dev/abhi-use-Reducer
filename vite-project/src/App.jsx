import { useReducer } from "react";
import { todoReducer } from "../Reducer/todoReducer";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import "./App.css"
import Counter from "../components/Counter";
import TestCounter from "../components/TestCounter";
export default function App() {
  const [todos, dispatch] = useReducer(todoReducer, []);

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold text-center mb-4">Todo App</h1>
      <TodoForm dispatch={dispatch} />
      <TodoList todos={todos} dispatch={dispatch} />

      <Counter/>
      <TestCounter/>
    </div>
  );
}
