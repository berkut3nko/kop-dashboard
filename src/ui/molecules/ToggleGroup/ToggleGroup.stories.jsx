import ToggleGroup from './ToggleGroup.jsx'

const meta = {
  title: 'Дизайн-система/Молекули/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Група кнопок-перемикачів (тип графіка, режим показників). Контракт props: options ' +
          '({value, label}), value, onChange, label та size. Кнопки рендерить атом Button, ' +
          'тому ToggleGroup не дублює вигляд кнопки.',
      },
    },
  },
}

export default meta

export function ChartTypes() {
  return (
    <ToggleGroup
      options={[{ value: 'line', label: 'Лінійний' }, { value: 'bar', label: 'Стовпчиковий' }]}
      value="bar"
      onChange={() => {}}
      label="Тип графіка"
    />
  )
}

export function Units() {
  return (
    <ToggleGroup
      options={[{ value: 'absolute', label: 'Загальні' }, { value: 'perMillion', label: 'На 1 млн' }]}
      value="absolute"
      onChange={() => {}}
      label="Режим показників"
    />
  )
}