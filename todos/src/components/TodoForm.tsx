import type { Todo } from "../types/todo";
import type { UseMutationResult } from "@tanstack/react-query";

type Props = {
  text: string;
  setText: (v: string) => void;
  editId: number | null;
  addMutation: UseMutationResult<Todo, unknown, Todo>;
  updateMutation: UseMutationResult<Todo, unknown, Todo>;
};

export default function TodoForm({
  text,
  setText,
  editId,
  addMutation,
  updateMutation,
}: Props) {
  return (
    <div className="flex gap-3 mb-8">
      <input
        className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white hover:border-gray-300"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
      />

      {editId !== null ? (
        <button
          className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-white text-sm font-medium shadow-sm shadow-amber-200 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-1"
          onClick={() => {
            if (!text.trim()) return;
            updateMutation.mutate({ id: editId, title: text });
          }}
        >
          Update
        </button>
      ) : (
        <button
          className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-medium shadow-sm shadow-blue-200 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1"
          onClick={() => {
            if (!text.trim()) return;
            addMutation.mutate({ id: Date.now(), title: text });
            setText("");
          }}
        >
          Add
        </button>
      )}
    </div>
  );
}