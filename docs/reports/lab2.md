# ЛР 2 — Дані з API, стани запиту, сортування (варіант 8: disease.sh)

**Тема.** Дані з API, стани запиту, сортування — реальні дані з disease.sh замінюють mock-дані з ЛР1.
**Мета.** Навчитися завантажувати реальні дані з зовнішнього API за допомогою хуків useState і useEffect, коректно обробляти стани завантаження та помилок, а також виводити й сортувати дані у вигляді таблиці/списку.
**Варіант.** 8 — disease.sh (Епідемстатистика).
**Репозиторій.** https://git.ztu.edu.ua/ipz243_dos/kop-dashboard/-/tree/lab-2

## 1. Що зроблено

Mock-дані (`src/data/mockData.js`) і компоненти ЛР1, які не потрібні в ЛР2 (`FilteredList`, `Counter`), видалені; `App.jsx` переписано як композиція двох контейнерів.

### 1. Завантаження даних через useEffect

- `src/api/diseaseApi.js` — відокремлений модуль з URL-ами API та функціями `getGlobalStats()` (`GET /v3/covid-19/all`) і `getCountries()` (`GET /v3/covid-19/countries?sort=cases`). Функції кидають Error на HTTP-помилці; `getCountries()` перевіряє форму (`Array.isArray` → порожній масив).
- `src/containers/GlobalStatsContainer.jsx` — при монтуванні (`useEffect` з `[]` deps) виконує `getGlobalStats()` і зберігає об'єкт у стані (`global`). Guard `cancelled` уникає оновлення стану після розмонтування (у StrictMode ефект виконується двічі).
- `src/containers/CountriesContainer.jsx` — симетрично: `useEffect` → `getCountries()` → `useState(countries)`.

### 2. Стани запиту (loading / error / empty)

У кожному контейнері є стан `status` (`loading` / `error` / `empty` / `ready`) і `error` (рядок помилки з API), рендеряться умовно. Presentation-слой `src/components/StatusMessage/StatusMessage.jsx` — presentational-компонент (`kind`, `title`, `children`): `loading` — індикатор, `error` — `role="alert"` (доступність), `empty` — повідомлення «Немає даних».

### 3. Таблиця/список даних

`src/components/CountryTable/CountryTable.jsx` — презентаційна таблиця з 7 значущих колонок: країна, континент (переведений українською через локальний словник), випадки, смерті, одужали, активні, випадки на 1 млн. Рядки рендеряться зі сортованого масиву, отриманого через props. `key` — `countryInfo?.iso3 ?? country` (стабільне значення, стійке до `iso3 = null`). Числа форматуються через `formatNumber` (uk-UA).

### 4. Сортування (derived state)

`src/containers/CountriesContainer.jsx` тримає `sortKey` і `sortDirection` (`'asc'`/`'desc'`). Відсортований масив — похідний: `useMemo` робить `[...countries].sort(...)` — оригінальний масив ніколи не мутується. Заголовки таблиці — клікабельні кнопки (`onSort(key)`): повторний клік на тому самому полю переключатиме напрямок, нове поле — ініціальний дефолт (текст країни — `asc`, числові показники — `desc`). Презентаційний компонент рендерить активне поле з `aria-pressed` і стрілкою напрямку.

### 5. Живі KPI

`src/containers/GlobalStatsContainer.jsx` підставляє картки з реальних даних: `buildKpiCards(global, mode)` (`src/utils/kpi.js`) рахує значення з полів API (`cases`, `deaths`, `active`, `recovered`) і бейдж «сьогодні» з дельт `todayCases`/`todayDeaths`/`todayRecovered`/активних (`todayCases - todayRecovered - todayDeaths`). `UnitsToggle` (`src/components/UnitsToggle/UnitsToggle.jsx`) переключатиме режим `'absolute'` ↔ `'perMillion'` (= value/population × 10⁶ через `perOneMillion`); обчислення — у `src/utils/kpi.js` (через `formatNumber` у `src/utils/format.js`). Картки рендеряться `KpiCard` (`src/components/KpiCard/KpiCard.jsx`) з props `title`, `value`, `unit`, `trend`, `tone`.

### Композиція

`src/App.jsx` компонує шапку + `GlobalStatsContainer` + `CountriesContainer`. Дані течуть вниз через props; вверх — лише callback'и (`onChange`, `onSort`).

## 2. Таблиця критеріїв оцінювання

| Критерій | Бали | Де виконано |
|---|---|---|
| Дані з API через useEffect у стані | 2 | `src/containers/GlobalStatsContainer.jsx` (`useEffect` → `getGlobalStats()` → `useState`) і `src/containers/CountriesContainer.jsx` (`useEffect` → `getCountries()` → `useState`); `src/api/diseaseApi.js` — функції запитів. Fetch виконується лише в ефекті; `cancelled` guard уникає оновлення стану після розмонтування. |
| Таблиця/список (≥4–5 полів) | 2 | `src/components/CountryTable/CountryTable.jsx` — 7 колонок; даний `countries` отриманий через props зі стану `CountriesContainer.jsx`. |
| Стани loading / error / empty, KPI з реальних даних | 1 | Три стани рендеряться через `src/components/StatusMessage/StatusMessage.jsx` у обох контейнерах; KPI — `buildKpiCards(global, mode)` з `global` з API. |
| Сортування за ≥2 полями з напрямком (derived state) | 1 | `src/containers/CountriesContainer.jsx` — `useMemo` + `[...countries].sort(...)`; `sortKey`/`sortDirection` у стані; заголовки з перемиканням напрямку (`onSort`); `CountryTable` — `aria-pressed` + стрілка. |
| Чистота коду, розділення логіки й виду, key, імутабельність | 2 | Container / presentational-розділення; `key` = `countryInfo?.iso3 ?? country`; імутабельні оновлення (`useState` з функціями-апдейтерами; `useMemo` вироблення нового масиву); без `console.log` і мертвого коду; UI — українською. |

## 3. Як запустити

```bash
npm install
npm run dev
npm run build
npm run lint
```

> Додаткових залежностей не додано: стек залишається як у ЛР1 (Vite + React 19).

## 4. Питання до захисту (КОП-практики)

1. **Чому дані завантажуються через `useEffect`, а не в рендері?** Запит до API — side-effect. У рендері fetch повторювався б при кожному рендері; `useEffect` з `[]` deps дає одноразовий запуск при монтуванні, а функція cleanup (`cancelled` guard) уникає оновлення стану після розмонтування — і спрацьовує у StrictMode, де ефект виконується двічі.

2. **Чому поділ контейнер/представлення?** Container володіє логікою (стан, запит, derived state), presentational — лише рендер через props. Це separation of concerns: таблицю можна перевикористовувати і тестувати без контейнера; контейнер передає дані через props.

3. **Чому три стани рендеряться умовно?** `loading` під час запиту (індикатор, не порожня таблиця), `error` за помилки API (`role="alert"` для доступності), `empty` для порожнього відповіді. Це умовний рендеринг станів: UI відповідно відображає ситуацію.

4. **Чому сортування — derived state?** Відсортований масив не мутує оригінал і не дублює стан; `useMemo` обчислює його з `[countries, sortKey, sortDirection]`. `[...countries].sort(...)` створює новий масив — оригінальний масив у `countries` ніколи не змінюється прямо.

5. **Як працює перемикання прямо сортування?** `handleSort(key)`: повторний клік по тому самому полю переключає `sortDirection` (`asc` ↔ `desc`); нове поле — `sortKey` стає новим, `sortDirection` має дефолт (`country` → `asc`, числові — `desc`).

6. **Який `key` використовується в таблиці і чому?** `iso3 ?? country`. `iso3` може бути `null` у деяких записів API; у цьому разі fallback на назву. Індекс масиву — недопустимий ключ (не стабільний при сортуванні, не ідентифікатор записи).

7. **Як KPI перераховуються з реальних даних?** `buildKpiCards(global, mode)` рахує значення з `cases`, `deaths`, `active`, `recovered` і бейдж «сьогодні» з дельт `todayCases`/`todayDeaths`/`todayRecovered`/`active` (активні — `todayCases - todayRecovered - todayDeaths`). У режимі `perMillion` значення обчислюються як `value/population × 10⁶`.

8. **Чому KPI і таблиця в окремних контейнерах?** Кожен контейнер має свої дані: KPI бачить лише `global`, таблиця бачить `countries`. `App` компонує їх без власного стану. Стан `mode` піднятий до контейнера KPI (там, де потрібні і перемикач, і картки), не до нижчого рівня.

9. **Як оновлення стану імутабельні?** `useState` setters використовують функції-апдейтери; рядки таблиці формуються через `map`; `buildKpiCards` і `sorted` виробляють нові об'єкти/масиви; оригінал ніколи не мутирується прямо.

10. **Чому UnitsToggle — controlled-компонент?** Стан `mode` у `GlobalStatsContainer` (там, де потрібні і перемикач, і картки); `UnitsToggle` отримує `mode` і `onChange` через props і сам не тримає стан. `aria-pressed` дає доступність вибору режиму.
