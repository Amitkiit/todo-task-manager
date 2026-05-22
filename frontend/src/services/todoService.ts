import axios from "axios";

const API = "http://localhost:5000/api/tasks";

export const getTodos = async () => {
  return await axios.get(API);
};

export const createTodo = async (title: string) => {
  return await axios.post(API, {
    title,
    completed: false,
  });
};

export const deleteTodo = async (id: string) => {
  return await axios.delete(`${API}/${id}`);
};

export const updateTodo = async (
  id: string,
  completed: boolean
) => {
  return await axios.put(`${API}/${id}`, {
    completed,
  });
};