import Card from './Card.jsx'

const meta = {
  title: 'Дизайн-система/Атоми/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Контейнерна картка. Контракт props: padding (none, sm, md, lg), raised (тінь картки), ' +
          'as (семантичний тег: div, section, article) та className для власних доданків. ' +
          'Вміст приходить через children, тому атом не знає, що всередині.',
      },
    },
  },
  argTypes: {
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    raised: { control: 'boolean' },
    as: { control: 'select', options: ['div', 'section', 'article'] },
  },
}

export default meta

export function Paddings() {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
      <Card padding="sm" raised>
        sm
      </Card>
      <Card padding="md" raised>
        md
      </Card>
      <Card padding="lg" raised>
        lg
      </Card>
    </div>
  )
}

export function Flat() {
  return <Card>Картка без тіні</Card>
}

export function Raised() {
  return (
    <Card as="section" padding="lg" raised>
      Секція з піднесенням
    </Card>
  )
}