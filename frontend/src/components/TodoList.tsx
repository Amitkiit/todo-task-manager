import TodoItem from "./TodoItem";
import { Todo } from "../types/todo";

interface Props {
  todos: Todo[];
  removeTodo: (id: string) => void;
  toggleTodo: (
    id: string,
    completed: boolean
  ) => void;
}

const TodoList = ({
  todos,
  removeTodo,
  toggleTodo,
}: Props) => {
  return (
    <>
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          removeTodo={removeTodo}
          toggleTodo={toggleTodo}
        />
      ))}
    </>
  );
};

export default TodoList;