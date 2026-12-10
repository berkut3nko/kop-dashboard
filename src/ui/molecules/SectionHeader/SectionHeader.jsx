import './SectionHeader.css'

// Молекула SectionHeader: заголовок розділу, короткий підпис і права частина
// (наприклад перемикач). Усе приходить через props: title, note, actions,
// тому заголовок однаковий у всьому застосунку, а права частина довільна.
function SectionHeader({ title, note, actions = null }) {
  return (
    <div className="ui-section-header">
      <div className="ui-section-header-text">
        <h2 className="ui-section-header-title">{title}</h2>
        {note ? <p className="ui-section-header-note">{note}</p> : null}
      </div>
      {actions ? <div className="ui-section-header-actions">{actions}</div> : null}
    </div>
  )
}

export default SectionHeader