import Badge from '../../atoms/Badge/Badge.jsx'
import Card from '../../atoms/Card/Card.jsx'
import Spinner from '../../atoms/Spinner/Spinner.jsx'
import './StatusMessage.css'

// Організм StatusMessage: блок-повідомлення про стан завантаження, помилку
// або порожній результат. Усе приходить через props: kind (loading, error, empty,
// info), title, children. Композиція атомів: Card як контейнер, Badge для мітки
// типу стану, Spinner для стану завантаження.
const LABEL_BY_KIND = {
  empty: 'Порожньо',
  error: 'Помилка',
  info: 'Інфо',
  loading: 'Завантаження',
}

const TONE_BY_KIND = {
  empty: 'neutral',
  error: 'danger',
  info: 'neutral',
  loading: 'neutral',
}

function StatusMessage({ kind = 'info', title, children = null }) {
  const role = kind === 'error' ? 'alert' : 'status'

  return (
    <Card padding="lg" className={`ui-status-message ui-status-message--${kind}`}>
      <div className="ui-status-message-body" role={role}>
        <Badge tone={TONE_BY_KIND[kind] ?? 'neutral'}>
          {LABEL_BY_KIND[kind] ?? LABEL_BY_KIND.info}
        </Badge>
        {kind === 'loading' ? <Spinner label="Завантаження даних" /> : null}
        {title ? <p className="ui-status-message-title">{title}</p> : null}
        {children ? <p className="ui-status-message-text">{children}</p> : null}
      </div>
    </Card>
  )
}

export default StatusMessage