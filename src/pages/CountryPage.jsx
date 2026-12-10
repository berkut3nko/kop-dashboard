import { useParams } from 'react-router'
import { getCountry } from '../api/diseaseApi.js'
import { useFetch } from '../hooks/useFetch.js'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectIsFavorite } from '../store/selectors.js'
import { formatNumber } from '../utils/format.js'
import { StatusMessage, StatCard, StatRow, Badge } from '../ui/index.js'
import { Link } from 'react-router'
import CountryTimelineContainer from '../containers/CountryTimelineContainer.jsx'
import Button from '../ui/atoms/Button/Button.jsx'
import './CountryPage.css'

const CONTINENT_LABELS = {
  'North America': 'Північна Америка',
  'South America': 'Південна Америка',
  Europe: 'Європа',
  Asia: 'Азія',
  Africa: 'Африка',
  Oceania: 'Океанія',
}

function ContinentBadge({ continent }) {
  return <Badge tone="neutral">{CONTINENT_LABELS[continent] ?? continent ?? '—'}</Badge>
}

function MetricCard({ title, value, unit = '' }) {
  return (
    <StatCard
      title={title}
      value={formatNumber(value)}
      unit={unit}
    />
  )
}

function CountryDetail({ country }) {
  return (
    <div className="country-detail">
      <div className="country-detail-header">
        <div className="country-detail-title-group">
          <h1 className="country-detail-name">{country.country}</h1>
          <ContinentBadge continent={country.continent} />
        </div>
        <img
          className="country-detail-flag"
          src={country.countryInfo?.flag}
          alt={`Прапор ${country.country}`}
        />
      </div>

      <div className="country-detail-metrics">
        <MetricCard title="Усього випадків" value={country.cases ?? 0} />
        <MetricCard title="Смерті" value={country.deaths ?? 0} />
        <MetricCard title="Одужали" value={country.recovered ?? 0} />
        <MetricCard title="Активні" value={country.active ?? 0} />
        <MetricCard title="Критичні" value={country.critical ?? 0} />
        <MetricCard title="Тести" value={country.tests ?? 0} />
        <MetricCard title="Населення" value={country.population ?? 0} />
      </div>

      <div className="country-detail-secondary">
        <StatRow label="Випадки на 1 млн" value={formatNumber(Math.round(country.casesPerOneMillion ?? 0))} />
        <StatRow label="Смерті на 1 млн" value={formatNumber(Math.round(country.deathsPerOneMillion ?? 0))} />
      </div>

      <div className="country-detail-info">
        <StatRow label="Код ISO3" value={country.countryInfo?.iso3 ?? '—'} />
        <StatRow label="Код ISO2" value={country.countryInfo?.iso2 ?? '—'} />
        <StatRow label="ID" value={country.countryInfo?._id ?? '—'} />
      </div>
    </div>
  )
}

function CountryPage() {
  const { iso3 } = useParams()
  const { data: country, loading, error } = useFetch(getCountry, iso3)
  const isFavorite = useDashboardStore(selectIsFavorite(iso3))
  const toggleFavorite = useDashboardStore((state) => state.toggleFavorite)

  return (
    <div className="country-page">
      <div className="country-page-actions">
        <Link to="/" className="country-page-back">
          Назад до дашборду
        </Link>
        <Button
          variant={isFavorite ? 'secondary' : 'ghost'}
          pressed={isFavorite}
          ariaLabel={isFavorite ? 'Видалити країну з обраного' : 'Додати країну в обране'}
          onClick={() => toggleFavorite(iso3)}
        >
          <span aria-hidden="true">{isFavorite ? '★' : '☆'}</span>
        </Button>
      </div>

      {error ? (
        <StatusMessage kind="error" title="Не вдалося завантажити країну">
          {error}
        </StatusMessage>
      ) : null}

      {loading ? (
        <StatusMessage kind="loading" title="Завантаження даних країни…" />
      ) : null}

      {country && !loading ? <CountryDetail country={country} /> : null}

      {country && !loading ? <CountryTimelineContainer iso3={iso3} /> : null}
    </div>
  )
}

export default CountryPage