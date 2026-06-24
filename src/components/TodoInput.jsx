import { useState } from "react";

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onAdd(value);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Write a new task..."
        className="flex-1 rounded-xl border border-line bg-paper px-4 py-3 text-sm
                   text-ink placeholder:text-ink-soft outline-none
                   focus:border-accent focus:ring-2 focus:ring-accent-soft
                   transition-colors"
      />
      <button
        type="submit"
        className="rounded-xl bg-accent px-5 py-3 text-sm font-medium text-paper
                   hover:bg-accent-hover active:scale-95 transition-all
                   disabled:opacity-40 disabled:pointer-events-none"
        disabled={!value.trim()}
      >
        Add
      </button>
    </form>
  );
}
