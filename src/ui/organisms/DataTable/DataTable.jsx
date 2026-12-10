import { Link } from 'react-router'
import Button from '../../atoms/Button/Button.jsx'
import Table from '../../atoms/Table/Table.jsx'
import './DataTable.css'

// Молекула FavoriteCell: зірка обраного в рядку таблиці. Ознака обраності
// приходить пропом isFavorite, клік — через onToggle; власного стану немає.
function FavoriteCell({ isFavorite, label, onToggle }) {
  return (
    <Button
      variant={isFavorite ? 'secondary' : 'ghost'}
      size="sm"
      pressed={isFavorite}
      ariaLabel={label}
      title={label}
      onClick={onToggle}
    >
      <span aria-hidden="true">{isFavorite ? '★' : '☆'}</span>
    </Button>
  )
}

// Колонки з форматом дашборду приходить у props, але назва країни та клік по ній
// це навігація: посилання будує організм, отже контейнер не знає про react-router.
function buildColumns({ onToggleFavorite, favorites, renderers = {} }) {
  const favoriteSet = new Set(favorites)

  return [
    {
      key: 'country',
      label: 'Країна',
      sortable: true,
      render: (row) => {
        const link = (
          <Link className="ui-data-table-link" to={`/country/${row.key}`}>
            {row.title}
          </Link>
        )
        return renderers.country ? renderers.country(row, link) : link
      },
    },
    {
      key: 'continent',
      label: 'Континент',
      sortable: false,
      tone: 'muted',
      render: (row) => renderers.continent ? renderers.continent(row) : row.continentLabel,
    },
    {
      key: 'cases',
      label: 'Випадки',
      sortable: true,
      align: 'right',
      render: (row) => (renderers.cases ? renderers.cases(row) : row.cases),
    },
    {
      key: 'deaths',
      label: 'Смерті',
      sortable: true,
      align: 'right',
      render: (row) => (renderers.deaths ? renderers.deaths(row) : row.deaths),
    },
    {
      key: 'recovered',
      label: 'Одужали',
      sortable: true,
      align: 'right',
      render: (row) => (renderers.recovered ? renderers.recovered(row) : row.recovered),
    },
    {
      key: 'active',
      label: 'Активні',
      sortable: true,
      align: 'right',
      render: (row) => (renderers.active ? renderers.active(row) : row.active),
    },
    {
      key: 'casesPerOneMillion',
      label: 'На 1 млн',
      sortable: true,
      align: 'right',
      render: (row) => (renderers.casesPerOneMillion ? renderers.casesPerOneMillion(row) : row.casesPerOneMillion),
    },
    {
      key: 'favorite',
      label: 'Обране',
      sortable: false,
      align: 'right',
      render: (row) => {
        const isFavorite = favoriteSet.has(row.key)
        return (
          <FavoriteCell
            isFavorite={isFavorite}
            label={`${isFavorite ? 'Видалити' : 'Додати'} ${row.title} ${isFavorite ? 'з обраного' : 'в обране'}`}
            onToggle={() => onToggleFavorite(row.key)}
          />
        )
      },
    },
  ]
}

// Дані, сортування та обране приходить через props; організм лише розкладає
// їх по колонках атома Table і додає рядок-молекулу для обраного.
function DataTable({
  rows,
  sortKey,
  sortDirection,
  onSort,
  favorites = [],
  onToggleFavorite,
  renderers = {},
}) {
  const columns = buildColumns({ onToggleFavorite, favorites, renderers })

  return (
    <div className="ui-data-table">
      <Table
        columns={columns}
        rows={rows.map((row) => ({ ...row, key: row.key }))}
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={onSort}
        bordered
        flush
      />
    </div>
  )
}

export default DataTable