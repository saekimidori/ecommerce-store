export function Toast({ message, actionLabel, onAction, onDismiss }) {
  return (
    <div className="toast">
      <span>{message}</span>
      {onAction && (
        <button className="toast-action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
      <button className="toast-close" onClick={onDismiss} aria-label="Dismiss notification">
        ×
      </button>
    </div>
  )
}