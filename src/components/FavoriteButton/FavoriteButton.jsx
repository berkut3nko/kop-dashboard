import './FavoriteButton.css'

// Кнопка «обраності». Презентаційна: ознака обраності приходить через props
// (isFavorite), клік повідомляється нагору через onToggle; власного стану не має.
function FavoriteButton({ isFavorite, onToggle, label }) {
  const className = isFavorite ? 'favorite-button favorite-button--active' : 'favorite-button'
  return (
    <button
      type="button"
      className={className}
      aria-pressed={isFavorite}
      aria-label={label ?? (isFavorite ? 'Видалити з обраного' : 'Додати в обране')}
      title={label ?? (isFavorite ? 'Видалити з обраного' : 'Додати в обране')}
      onClick={onToggle}
    >
      <span aria-hidden="true">{isFavorite ? '★' : '☆'}</span>
      <span className="favorite-button-text">{isFavorite ? 'В обраному' : 'В обране'}</span>
    </button>
  )
}

export default FavoriteButton