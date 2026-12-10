import './Button.css'

// Атом Button: варіативність через props variant (primary, secondary, ghost, danger)
// та size (sm, md). Жодних даних дашборду: лише текст, клік та стан disabled.
function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  pressed,
  ariaLabel,
  title,
  onClick,
  children,
}) {
  return (
    <button
      type={type}
      className={`ui-button ui-button--${variant} ui-button--${size}`}
      disabled={disabled}
      aria-pressed={pressed}
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button