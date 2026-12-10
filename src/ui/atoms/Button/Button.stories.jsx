import Button from './Button.jsx'

const meta = {
  title: 'Дизайн-система/Атоми/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Кнопка з варіантами через props: variant (primary, secondary, ghost, danger), ' +
          'size (sm, md), disabled та pressed (стан aria-pressed для кнопок-перемикачів). ' +
          'Подія кліку приходить пропом onClick, тому атом не знає нічого про дашборд.',
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'radio', options: ['sm', 'md'] },
    disabled: { control: 'boolean' },
    pressed: { control: 'boolean' },
    children: { control: 'text' },
  },
}

export default meta

export function Variants() {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </div>
  )
}

export function Sizes() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
      <Button size="md">Компактна</Button>
      <Button size="sm">Мала</Button>
    </div>
  )
}

export function Disabled() {
  return <Button disabled>Недоступна</Button>
}

export function Toggle() {
  return <Button variant="secondary">Активний перемикач</Button>
}

Toggle.args = {
  pressed: true,
  'aria-label': 'Активний перемикач',
}