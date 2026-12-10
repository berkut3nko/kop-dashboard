import './Table.css'

// Атом Table: універсальна таблиця без знань про дані дашборду.
// Контракт: columns ({ key, label, align, render }) та rows (масив об'єктів з key).
// Сортування приходить ззовні через props sortKey, sortDirection, onSort.
function Table({
  columns,
  rows,
  bordered = false,
  flush = false,
  sortKey = null,
  sortDirection = 'asc',
  onSort = null,
  onRowClick = null,
}) {
  return (
    <div className={`ui-table-wrap${bordered ? ' ui-table-wrap--bordered' : ''}${flush ? ' ui-table-wrap--flush' : ''}`}>
      <table className="ui-table">
        <thead>
          <tr>
            {columns.map((column) => {
              const active = sortKey === column.key
              const numeric = column.align === 'right'

              return (
                <th
                  key={column.key}
                  scope="col"
                  className={`ui-table-head-cell${numeric ? ' ui-table-head-cell--numeric' : ''}`}
                >
                  {onSort && column.sortable ? (
                    <button
                      type="button"
                      className="ui-table-sort"
                      aria-label={`Сортувати за полем: ${column.label}`}
                      aria-pressed={active}
                      onClick={() => onSort(column.key)}
                    >
                      {column.label}
                      {active ? (
                        <span aria-hidden="true">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                      ) : null}
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.key}
              className={[
                'ui-table-body-row',
                row.highlighted ? 'ui-table-body-row--highlighted' : '',
                onRowClick ? 'ui-table-body-row--interactive' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {columns.map((column) => {
                const cell = column.render ? column.render(row) : row[column.key]

                return (
                  <td
                    key={column.key}
                    className={[
                      'ui-table-cell',
                      column.align === 'right' ? 'ui-table-cell--numeric' : '',
                      column.tone === 'strong' ? 'ui-table-cell--strong' : '',
                      column.tone === 'muted' ? 'ui-table-cell--muted' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {cell}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table