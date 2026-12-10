import Button from '../../atoms/Button/Button.jsx'
import Card from '../../atoms/Card/Card.jsx'
import FormField from '../../molecules/FormField/FormField.jsx'
import Input from '../../atoms/Input/Input.jsx'
import Select from '../../atoms/Select/Select.jsx'
import './FilterPanel.css'

// Організм FilterPanel: панель фільтрів, зібрана з Card, FormField, Input та Select.
// Поля описуються пропом fields ({ id, label, kind, placeholder, options, error }),
// кожен контрол прив'язується до форми ззовні через fieldProps (register).
function FilterPanel({ title, description, fields, fieldProps, onReset, resetLabel = 'Скинути фільтри' }) {
  return (
    <Card as="section" padding="lg" className="ui-filter-panel">
      <form className="ui-filter-panel-form" noValidate aria-label={title} onSubmit={(event) => event.preventDefault()}>
        <div className="ui-filter-panel-head">
          <h2 className="ui-filter-panel-title">{title}</h2>
          {description ? <p className="ui-filter-panel-description">{description}</p> : null}
        </div>

        <div className="ui-filter-panel-grid">
          {fields.map((field) => {
            const invalid = Boolean(field.error)
            const control =
              field.kind === 'select' ? (
                <Select id={field.id} options={field.options} invalid={invalid} {...fieldProps(field.id)} />
              ) : (
                <Input
                  id={field.id}
                  type={field.kind === 'number' ? 'number' : 'text'}
                  placeholder={field.placeholder}
                  min={field.min}
                  step={field.step}
                  autoComplete="off"
                  invalid={invalid}
                  {...fieldProps(field.id)}
                />
              )

            return (
              <FormField
                key={field.id}
                id={field.id}
                label={field.label}
                error={field.error}
                control={control}
              />
            )
          })}
        </div>

        <div className="ui-filter-panel-actions">
          <Button variant="secondary" onClick={onReset}>
            {resetLabel}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export default FilterPanel