import './FormField.css'

// Молекула FormField: підпис, контрол (input або select через props control)
// і повідомлення про помилку. Композиція атомів: контрол приходить ззовні,
// тож FormField не знає, який саме контрол усередині.
function FormField({ id, label, error, control }) {
  return (
    <div className="ui-form-field">
      <label className="ui-form-field-label" htmlFor={id}>
        {label}
      </label>
      {control}
      {error ? (
        <span className="ui-form-field-error" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  )
}

export default FormField