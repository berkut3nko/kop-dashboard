import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useDashboardStore } from '../../store/dashboardStore.js'
import { selectTheme } from '../../store/selectors.js'
import { getTokens } from '../../ui/tokens.js'
import { formatCompact } from '../../utils/format.js'
import './CountriesChart.css'

// Графічний віджет. Тип графіка задається пропом `type` (варіативність через props):
// 'line' — LineChart, 'bar' — BarChart. Дані приходить пропом `points`.
// Кольори серій і осей беруться з токенів через getTokens(theme), тому графік
// автоматично підлаштовується під тему.
function CountriesChart({ type = 'bar', points, xKey = 'name', casesLabel = 'Випадки', deathsLabel = 'Смерті' }) {
  const theme = useDashboardStore(selectTheme)
  const tokens = getTokens(theme)

  const common = (
    <>
      <CartesianGrid strokeDasharray="3 3" stroke={tokens.color.border} vertical={false} />
      <XAxis
        dataKey={xKey}
        tick={{ fontSize: 12, fill: tokens.color.text }}
        tickLine={false}
        axisLine={{ stroke: tokens.color.border }}
        minTickGap={16}
      />
      <YAxis
        tickFormatter={formatCompact}
        tick={{ fontSize: 12, fill: tokens.color.text }}
        tickLine={false}
        axisLine={{ stroke: tokens.color.border }}
        width={72}
      />
      <Tooltip formatter={(value, name) => [formatCompact(Number(value)), name]} />
      <Legend wrapperStyle={{ fontSize: '0.85rem', paddingTop: 8 }} />
    </>
  )

  const casesSeries =
    type === 'line' ? (
      <Line
        type="monotone"
        dataKey="cases"
        name={casesLabel}
        stroke={tokens.color.primary}
        strokeWidth={2}
        dot={{ r: 3 }}
        activeDot={{ r: 5 }}
      />
    ) : (
      <Bar dataKey="cases" name={casesLabel} fill={tokens.color.primary} radius={[4, 4, 0, 0]} />
    )

  const deathsSeries =
    type === 'line' ? (
      <Line
        type="monotone"
        dataKey="deaths"
        name={deathsLabel}
        stroke={tokens.color.danger}
        strokeWidth={2}
        dot={{ r: 3 }}
        activeDot={{ r: 5 }}
      />
    ) : (
      <Bar dataKey="deaths" name={deathsLabel} fill={tokens.color.danger} radius={[4, 4, 0, 0]} />
    )

  return (
    <div className="countries-chart">
      <ResponsiveContainer width="100%" height={340}>
        {type === 'line' ? (
          <LineChart data={points} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
            {common}
            {casesSeries}
            {deathsSeries}
          </LineChart>
        ) : (
          <BarChart data={points} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
            {common}
            {casesSeries}
            {deathsSeries}
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}

export default CountriesChart