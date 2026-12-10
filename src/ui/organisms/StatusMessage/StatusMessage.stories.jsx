import StatusMessage from './StatusMessage.jsx'

const meta = {
  title: 'Дизайн-система/Організми/StatusMessage',
  component: StatusMessage,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Блок-повідомлення про стан завантаження, помилку або порожній результат. ' +
          'Контракт props: kind (loading, error, empty, info), title, children. ' +
          'Композиція атомів: Card як контейнер, Badge для мітки типу стану, Spinner для завантаження.',
      },
    },
  },
  argTypes: {
    kind: { control: 'select', options: ['loading', 'error', 'empty', 'info'] },
  },
}

export default meta

export function Loading() {
  return <StatusMessage kind="loading" title="Завантаження даних…" />
}

export function Error() {
  return <StatusMessage kind="error" title="Помилка">Не вдалося з\'єднатися з API.</StatusMessage>
}

export function Empty() {
  return <StatusMessage kind="empty" title="Нічого не знайдено">Скиньте фільтри або змініть пошук.</StatusMessage>
}

export function Info() {
  return <StatusMessage kind="info" title="Примітка">Дані оновлюються щогодини.</StatusMessage>
}