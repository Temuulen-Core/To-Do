import { useMemo, useState } from "react";
import { useTodos } from "./hooks/useTodos";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterTabs from "./components/FilterTabs";
import TodoStats from "./components/TodoStats";

export default function App() {
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos();

  const [filter, setFilter] = useState("all");

  // todos эсвэл filter өөрчлөгдөх үед л дахин тооцоолно (хэрэгцээгүй re-render-ээс сэргийлнэ).
  const visibleTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  return (
    <div className="min-h-screen bg-paper">
      <main className="mx-auto flex max-w-md flex-col gap-6 px-4 py-12 sm:py-16">
        {/* Гарчиг */}
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            Todo List
          </h1>
          <p className="text-sm text-ink-soft">
            Write down your tasks then manage them.
          </p>
        </header>

        {/* Нэмэх форм */}
        <TodoInput onAdd={addTodo} />

        {/* Шүүлтүүр — хоосон үед нуух нь UX-ийг цэвэр байлгана */}
        {todos.length > 0 && (
          <FilterTabs current={filter} onChange={setFilter} />
        )}

        {/* Жагсаалт */}
        <TodoList
          todos={visibleTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {/* Статистик */}
        {todos.length > 0 && (
          <TodoStats
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        )}
      </main>
    </div>
  );
}
