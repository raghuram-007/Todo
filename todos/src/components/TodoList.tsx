import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";
import type { UseMutationResult } from "@tanstack/react-query";

type Props = {
  todos: Todo[];
  setText: (v: string) => void;
  setEditId: (v: number) => void;
  deleteMutation: UseMutationResult<number, unknown, number>;
};

export default function TodoList({
  todos,
  setText,
  setEditId,
  deleteMutation,
}: Props) {
  return (
    <div className="space-y-2.5">
      {todos.length === 0 && (
        <p className="text-center text-sm text-gray-400 py-10">
          No todos yet. Add one above!
        </p>
      )}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          setText={setText}
          setEditId={setEditId}
          deleteMutation={deleteMutation}
        />
      ))}
    </div>
  );
}