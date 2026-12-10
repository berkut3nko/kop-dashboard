import Badge from './Badge.jsx'

const meta = {
  title: 'Дизайн-система/Атоми/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Значок стану. Контракт props: tone (neutral, success, danger) та вміст через children. ' +
          'Відтінки беруться з токенів --color-primary-soft, --color-success-soft та --color-danger-soft.',
      },
    },
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ['neutral', 'success', 'danger'],
      description: 'Семантичний відтінок значка.',
    },
    children: { control: 'text', description: 'Текст значка.' },
  },
}

export default meta

export function AllTones() {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
      <Badge tone="neutral">Континент</Badge>
      <Badge tone="success">Стабільно</Badge>
      <Badge tone="danger">Зростає</Badge>
    </div>
  )
}

export function Neutral() {
  return <Badge>Європа</Badge>
}