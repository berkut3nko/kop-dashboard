import Table from './Table.jsx'

const COLUMNS = [
  { key: 'name', label: 'Країна', sortable: true },
  { key: 'cases', label: 'Випадки', align: 'right', sortable: true },
  { key: 'deaths', label: 'Смерті', align: 'right' },
]

const ROWS = [
  { key: 'ukr', name: 'Україна', cases: '500 000', deaths: '10 000' },
  { key: 'pol', name: 'Польща', cases: '400 000', deaths: '8 000' },
]

const meta = {
  title: 'Дизайн-система/Атоми/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Універсальна таблиця без знань про дані. Контракт props: columns ({key, label, align, render}), ' +
          'rows (масив об\'єктів з key), sortKey, sortDirection, onSort, bordered, flush та onRowClick. ' +
          'Сортування приходить ззовні через props.',
      },
    },
  },
  argTypes: {
    bordered: { control: 'boolean' },
    flush: { control: 'boolean' },
  },
}

export default meta

export function Default() {
  return <Table columns={COLUMNS} rows={ROWS} />
}

export function Bordered() {
  return <Table columns={COLUMNS} rows={ROWS} bordered />
}

export function Sortable() {
  return <Table columns={COLUMNS} rows={ROWS} sortKey="cases" sortDirection="desc" onSort={() => {}} />
}