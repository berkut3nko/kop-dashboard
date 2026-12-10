import StatRow from './StatRow.jsx'

const meta = {
  title: 'Дизайн-система/Молекули/StatRow',
  component: StatRow,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Короткий рядок «підпис і значення» (наприклад, код ISO3 або показник на 1 млн). ' +
          'Контракт props: label, value. Усе приходить через props, тому молекула не знає, ' +
          'що саме показує.',
      },
    },
  },
}

export default meta

export function Default() {
  return <StatRow label="Код ISO3" value="UKR" />
}

export function PerMillion() {
  return <StatRow label="Випадки на 1 млн" value="4 500" />
}