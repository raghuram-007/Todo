import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTodos, addTodo, deleteTodo, updateTodo } from "./api/todoApi";
import type { Todo } from "../types/todo";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  const queryClient = useQueryClient();
  const [text, setText] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const { data: todos = [], isLoading, error } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  const addMutation = useMutation({
    mutationFn: addTodo,
    onMutate: async (newTodo: Todo) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      const prev = queryClient.getQueryData<Todo[]>(["todos"]);
      queryClient.setQueryData<Todo[]>(["todos"], (old = []) => [...old, newTodo]);
      return { prev };
    },
    onError: (_err, _data, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(["todos"], ctx.prev);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onMutate: async (id: number) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      const prev = queryClient.getQueryData<Todo[]>(["todos"]);
      queryClient.setQueryData<Todo[]>(["todos"], (old = []) => old.filter((t) => t.id !== id));
      return { prev };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(["todos"], ctx.prev);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
  });

  const updateMutation = useMutation({
    mutationFn: updateTodo,
    onMutate: async (updated: Todo) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      const prev = queryClient.getQueryData<Todo[]>(["todos"]);
      queryClient.setQueryData<Todo[]>(["todos"], (old = []) =>
        old.map((t) => (t.id === updated.id ? updated : t))
      );
      return { prev };
    },
    onError: (_err, _data, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(["todos"], ctx.prev);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
    onSuccess: () => {
      setEditId(null);
      setText("");
    },
  });

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-gray-400 animate-pulse">Loading todos...</p>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-red-400">Something went wrong.</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex justify-center items-start p-8">
      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-gray-800 tracking-tight">My Todos (Use Tanstack Query)</h1>
          <p className="text-sm text-gray-400 mt-1">{todos.length} task{todos.length !== 1 ? "s" : ""} remaining</p>
        </div>

        <div className="bg-white/70 backdrop-blur-sm border border-white/80 rounded-2xl p-6 shadow-xl shadow-blue-100/40">
          <TodoForm
            text={text}
            setText={setText}
            editId={editId}
            addMutation={addMutation}
            updateMutation={updateMutation}
          />
          <TodoList
            todos={todos}
            setText={setText}
            setEditId={setEditId}
            deleteMutation={deleteMutation}
          />
        </div>
      </div>
    </div>
  );
}