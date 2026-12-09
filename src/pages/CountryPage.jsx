import { useParams } from 'react-router'
import { getCountry } from '../api/diseaseApi.js'
import { useFetch } from '../hooks/useFetch.js'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectIsFavorite } from '../store/selectors.js'
import { formatNumber } from '../utils/format.js'
import StatusMessage from '../components/StatusMessage/StatusMessage.jsx'
import FavoriteButton from '../components/FavoriteButton/FavoriteButton.jsx'
import CountryTimelineContainer from '../containers/CountryTimelineContainer.jsx'
import { Link } from 'react-router'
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
  return (
    <span className="country-detail-badge">
      {CONTINENT_LABELS[continent] ?? continent ?? '—'}
    </span>
  )
}

function MetricCard({ title, value, unit = '' }) {
  return (
    <div className="country-detail-metric">
      <h3 className="country-detail-metric-title">{title}</h3>
      <p className="country-detail-metric-value">
        <span className="country-detail-metric-number">{formatNumber(value)}</span>
        {unit ? <span className="country-detail-metric-unit">{unit}</span> : null}
      </p>
    </div>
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
        <div className="country-detail-secondary-item">
          <span className="country-detail-secondary-label">Випадки на 1 млн</span>
          <span className="country-detail-secondary-value">
            {formatNumber(Math.round(country.casesPerOneMillion ?? 0))}
          </span>
        </div>
        <div className="country-detail-secondary-item">
          <span className="country-detail-secondary-label">Смерті на 1 млн</span>
          <span className="country-detail-secondary-value">
            {formatNumber(Math.round(country.deathsPerOneMillion ?? 0))}
          </span>
        </div>
      </div>

      <div className="country-detail-info">
        <div className="country-detail-info-item">
          <span className="country-detail-info-label">Код ISO3</span>
          <span className="country-detail-info-value">{country.countryInfo?.iso3 ?? '—'}</span>
        </div>
        <div className="country-detail-info-item">
          <span className="country-detail-info-label">Код ISO2</span>
          <span className="country-detail-info-value">{country.countryInfo?.iso2 ?? '—'}</span>
        </div>
        <div className="country-detail-info-item">
          <span className="country-detail-info-label">ID</span>
          <span className="country-detail-info-value">{country.countryInfo?._id ?? '—'}</span>
        </div>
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
        <FavoriteButton
          isFavorite={isFavorite}
          onToggle={() => toggleFavorite(iso3)}
          label={isFavorite ? 'Видалити країну з обраного' : 'Додати країну в обране'}
        />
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