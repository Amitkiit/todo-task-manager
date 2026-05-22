import { useState, type FormEvent } from "react";

interface Props {
  addTodo: (title: string) => void;
}

const TodoForm = ({ addTodo }: Props) => {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) return;
    addTodo(title);
    setTitle("");
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="d-flex gap-2 mb-4"
    >
      <input
        type="text"
        className="form-control"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="btn btn-primary">
        Add
      </button>
    </form>
  );
};

export default TodoForm;