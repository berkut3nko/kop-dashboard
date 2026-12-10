import SectionHeader from './SectionHeader.jsx'
import ToggleGroup from '../molecules/ToggleGroup/ToggleGroup.jsx'

const meta = {
  title: 'Дизайн-система/Молекули/SectionHeader',
  component: SectionHeader,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Заголовок розділу з підписом і правою частиною (actions). Контракт props: title, note, actions. ' +
          'Права частина довільна, тому заголовок однаковий у всьому застосунку, а actions можна ' +
          'поставити будь-який елемент, наприклад ToggleGroup.',
      },
    },
  },
}

export default meta

export function TitleOnly() {
  return <SectionHeader title="Країни" />
}

export function WithNote() {
  return <SectionHeader title="Ключові показники" note="Підсумки по вибраним країнам" />
}

export function WithActions() {
  return (
    <SectionHeader
      title="Випадки та смерті"
      note="20 країн у вибірці"
      actions={
        <ToggleGroup
          options={[{ value: 'line', label: 'Лінійний' }, { value: 'bar', label: 'Стовпчиковий' }]}
          value="bar"
          onChange={() => {}}
          label="Тип графіка"
        />
      }
    />
  )
}