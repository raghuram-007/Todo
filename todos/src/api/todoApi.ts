import type { Todo } from "../types/todo";

let todos: Todo[] = [
  { id: 1, title: "Learn React Query" },
  { id: 2, title: "Build Todo App" },
];

export const getTodos = async (): Promise<Todo[]> => {
  return todos;
};

export const addTodo = async (todo: Todo): Promise<Todo> => {
  todos.push(todo);
  return todo;
};

export const deleteTodo = async (id: number): Promise<number> => {
  todos = todos.filter((t) => t.id !== id);
  return id;
};

export const updateTodo = async (updated: Todo): Promise<Todo> => {
  todos = todos.map((t) =>
    t.id === updated.id ? updated : t
  );
  return updated;
};