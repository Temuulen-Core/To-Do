export default function TodoStats({
  activeCount,
  completedCount,
  onClearCompleted,
}) {
  return (
    <div className="flex items-center justify-between text-xs text-ink-soft">
      <span>
        {activeCount === 0
          ? "All tasks completed 🎉"
          : `${activeCount} tasks remaining`}
      </span>

      {completedCount > 0 && (
        <button
          type="button"
          onClick={onClearCompleted}
          className="font-medium text-ink-soft hover:text-accent transition-colors"
        >
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}
