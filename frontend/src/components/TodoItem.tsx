import { Todo } from "../types/todo";

interface Props {
  todo: Todo;
  removeTodo: (id: string) => void;
  toggleTodo: (
    id: string,
    completed: boolean
  ) => void;
}

const TodoItem = ({
  todo,
  removeTodo,
  toggleTodo,
}: Props) => {
  return (
    <div className="card p-3 mb-2 d-flex flex-row justify-content-between align-items-center">
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() =>
            toggleTodo(todo._id!, !todo.completed)
          }
          className="me-2"
        />

        <span
          style={{
            textDecoration: todo.completed
              ? "line-through"
              : "none",
          }}
        >
          {todo.title}
        </span>
      </div>

      <button
        className="btn btn-danger btn-sm"
        onClick={() => removeTodo(todo._id!)}
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;