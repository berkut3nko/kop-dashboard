import './Card.css'

// Атом Card: універсальна контейнерна картка (панель, блок, секція).
// Варіанти через props: padding (none, sm, md, lg) та raised (тінь).
// Компонент не знає, що всередині: вміст приходить через children.
function Card({ padding = 'md', raised = false, as: Tag = 'div', className = '', children }) {
  const classes = ['ui-card', `ui-card--${padding}`]
  if (raised) classes.push('ui-card--raised')
  if (className) classes.push(className)

  return (
    <Tag className={classes.join(' ')}>{children}</Tag>
  )
}

export default Card