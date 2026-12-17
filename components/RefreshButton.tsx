interface RefreshButtonProps {
  onRefresh: () => void;
  disabled: boolean;
}

export function RefreshButton({ onRefresh, disabled }: RefreshButtonProps) {
  return (
    <button
      type="button"
      onClick={onRefresh}
      disabled={disabled}
      className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50"
    >
      Làm mới
    </button>
  );
}