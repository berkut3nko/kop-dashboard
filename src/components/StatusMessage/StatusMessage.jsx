import './StatusMessage.css'

function StatusMessage({ kind = 'info', title = null, children = null }) {
  const role = kind === 'error' ? 'alert' : 'status'
  return (
    <div className={`status-message status-message--${kind}`} role={role}>
      {title ? <p className="status-message-title">{title}</p> : null}
      {children ? <p className="status-message-text">{children}</p> : null}
    </div>
  )
}

export default StatusMessage
