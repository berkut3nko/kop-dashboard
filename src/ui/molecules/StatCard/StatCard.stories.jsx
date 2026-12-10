import StatCard from './StatCard.jsx'
import Badge from '../../atoms/Badge/Badge.jsx'

const meta = {
  title: 'Дизайн-система/Молекули/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Карточка показника. Контракт props: title, value, unit, badge (необов\'язковий значок тренду) ' +
          'та raised. Композиція атомів: Card як контейнер, Badge у слоті badge. Значення вже ' +
          'відформатоване власником, тому молекула не знає нічого про дашборд.',
      },
    },
  },
}

export default meta

export function Default() {
  return <StatCard title="Усього випадків" value="12 345 678" unit="осіб" />
}

export function WithBadge() {
  return (
    <StatCard
      title="Смерті"
      value="234 567"
      badge={<Badge tone="danger">+120 за добу</Badge>}
      raised
    />
  )
}