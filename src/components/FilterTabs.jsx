const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

export default function FilterTabs({ current, onChange }) {
  return (
    <div className="flex gap-1 rounded-xl bg-paper-soft p-1">
      {FILTERS.map((filter) => {
        const isActive = current === filter.key;
        return (
          <button
            key={filter.key}
            type="button"
            onClick={() => onChange(filter.key)}
            className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-medium
                        transition-colors
                        ${
                          isActive
                            ? "bg-accent text-paper shadow-sm"
                            : "text-ink-soft hover:text-ink"
                        }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
