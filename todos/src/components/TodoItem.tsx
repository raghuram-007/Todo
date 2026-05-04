import type { Todo } from "../types/todo";
import type { UseMutationResult } from "@tanstack/react-query";

type Props = {
  todo: Todo;
  setText: (v: string) => void;
  setEditId: (v: number) => void;
  deleteMutation: UseMutationResult<number, unknown, number>;
};

export default function TodoItem({
  todo,
  setText,
  setEditId,
  deleteMutation,
}: Props) {
  return (
    <div className="group flex justify-between items-center bg-white border border-gray-100 rounded-xl px-5 py-4 shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-200">
      <div className="flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-blue-400 opacity-60 group-hover:opacity-100 transition-opacity duration-200" />
        <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-150">
          {todo.title}
        </span>
      </div>

      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          className="px-3 py-1.5 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg hover:bg-emerald-100 hover:border-emerald-200 active:scale-95 transition-all duration-150"
          onClick={() => {
            setEditId(todo.id);
            setText(todo.title);
          }}
        >
          Edit
        </button>

        <button
          className="px-3 py-1.5 text-xs font-medium bg-red-50 text-red-600 border border-red-100 rounded-lg hover:bg-red-100 hover:border-red-200 active:scale-95 transition-all duration-150"
          onClick={() => deleteMutation.mutate(todo.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}