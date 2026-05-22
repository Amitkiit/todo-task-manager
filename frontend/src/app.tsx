import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import {
  getTodos,
  createTodo,
  deleteTodo,
  updateTodo,
} from "./services/todoService";

import { Todo } from "./types/todo";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Fetch Todos
  const fetchTodos = async () => {
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add Todo
  const addTodo = async (title: string) => {
    await createTodo(title);
    fetchTodos();
  };

  // Delete Todo
  const removeTodo = async (id: string) => {
    await deleteTodo(id);
    fetchTodos();
  };

  // Toggle Todo
  const toggleTodo = async (
    id: string,
    completed: boolean
  ) => {
    await updateTodo(id, completed);
    fetchTodos();
  };

  return (
    <div className="container mt-5">
      <div className="col-md-6 mx-auto">
        <h2 className="mb-4 text-center">
          Todo Task Manager
        </h2>
        <TodoForm addTodo={addTodo} />
        <TodoList
          todos={todos}
          removeTodo={removeTodo}
          toggleTodo={toggleTodo}
        />
      </div>
    </div>
  );
}

export default App;