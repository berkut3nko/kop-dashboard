import DataTable from './DataTable.jsx'

const ROWS = [
  { key: 'ukr', title: 'Україна', continentLabel: 'Європа', cases: '500 000', deaths: '10 000', recovered: '400 000', active: '90 000', casesPerOneMillion: '12 000' },
  { key: 'pol', title: 'Польща', continentLabel: 'Європа', cases: '400 000', deaths: '8 000', recovered: '350 000', active: '42 000', casesPerOneMillion: '10 500' },
]

const meta = {
  title: 'Дизайн-система/Організми/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Таблиця даних, зібрана з атома Table. Контракт props: rows, sortKey, sortDirection, onSort, ' +
          'favorites, onToggleFavorite та renderers. Колонки будує організм, тому контейнер не знає ' +
          'про react-router: посилання на країну будується всередині.',
      },
    },
  },
}

export default meta

export function Default() {
  return (
    <DataTable
      rows={ROWS}
      sortKey="cases"
      sortDirection="desc"
      onSort={() => {}}
      favorites={['ukr']}
      onToggleFavorite={() => {}}
    />
  )
}