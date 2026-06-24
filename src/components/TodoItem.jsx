import { useState } from "react";

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  function startEdit() {
    setDraft(todo.text);
    setIsEditing(true);
  }

  function commitEdit() {
    onEdit(todo.id, draft);
    setIsEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") commitEdit();
    if (e.key === "Escape") {
      setDraft(todo.text);
      setIsEditing(false);
    }
  }

  return (
    <li
      className="group flex items-center gap-3 rounded-xl border border-line
                 bg-paper px-4 py-3 transition-colors hover:border-accent/40"
    >
      {/* Checkbox */}
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={
          todo.completed ? "Дууссан болгохыг болих" : "Дууссан болгох"
        }
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full
                    border-2 transition-colors
                    ${
                      todo.completed
                        ? "border-accent bg-accent"
                        : "border-line hover:border-accent"
                    }`}
      >
        {todo.completed && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-3 w-3 animate-pop text-paper"
          >
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Текст / Засах горим */}
      {isEditing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
          className="flex-1 rounded-md border border-accent bg-paper px-2 py-1
                     text-sm text-ink outline-none focus:ring-2 focus:ring-accent-soft"
        />
      ) : (
        <p
          onDoubleClick={startEdit}
          className={`flex-1 cursor-text select-none text-sm transition-colors
                      ${
                        todo.completed
                          ? "text-ink-soft line-through"
                          : "text-ink"
                      }`}
          title="Double click to edit"
        >
          {todo.text}
        </p>
      )}

      {/* Устгах товч — зөвхөн hover дээр харагдана (хичээлийн цэвэр UI-н үүднээс) */}
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label="Delete task"
        className="shrink-0 rounded-lg p-1.5 text-ink-soft opacity-0
                   transition-opacity hover:bg-accent-soft hover:text-accent
                   group-hover:opacity-100"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <path
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </li>
  );
}
