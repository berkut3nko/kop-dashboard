# ЛР 3 — Контрольована форма та власні хуки (варіант 8: disease.sh)

**Тема.** Контрольована форма фільтрів/пошуку + власні хуки (`useDebounce`, `useFetch`) для дашборду.
**Мета.** Навчитися будувати контрольовані форми в React і виносити повторювану логіку у власні хуки: панель фільтрів формує параметри, після затримки вводу (~400 мс) вони передаються у хук завантаження, таблиця країн і KPI оновлюються відповідно до вибірки.
**Варіант.** 8 — disease.sh (Епідемстатистика).
**Репозиторій.** https://git.ztu.edu.ua/ipz243_dos/kop-dashboard/-/tree/lab-3

## 1. Що зроблено

### 1. Контрольована форма фільтрів (≥3 поля)

`src/components/FilterPanel/FilterPanel.jsx` — презентаційна панель форми: 4 контрольовані поля — пошук за назвою, континент, мінімум випадків і ліміт країн. Логіка форми живиться в контейнері `src/containers/DashboardContainer.jsx` через `useForm` (react-hook-form) з `defaultValues`, `mode: 'onChange'` і глобальним `validate`. Поля підключені через `register('…')` — RHF тримає значення у власному стані, тому джерело істини — стан форми, а не DOM; помилки (`minCases`, `limit`) рендеряться з `formState.errors`. Чиста валідація та фільтрація без стану — у `src/utils/filterCountries.js`: `validateFilters(values)` (цілі ≥ 0 для випадків, ≥ 1 для ліміту) і `filterCountries(countries, params)` (пошук за назвою, континент, мінімум випадків, сортування за випадками та `slice(0, limit)`).

### 2. Власний хук useDebounce

`src/hooks/useDebounce.js` — затримка вводу: на кожну зміну значення ефект ставить таймер на `delay` (400 мс, константа `DEBOUNCE_DELAY`) і при cleanup скасовує його. Повертає затримане значення, тож запит із параметрами форми виконується лише після паузи користувача, а не на кожне натискання клавіші.

### 3. Власний хук useFetch

`src/hooks/useFetch.js` — приймає асинхронну fetch-функцію `fetcher(params)` і параметри запиту, повертає `{ data, loading, error }`. Effect із залежностями `[fetcher, params]` виконує `fetcher(params)`; стан оновлюється лише асинхронно (`.then`/`.catch`), guard `cancelled` не дає оновити стан після розмонтування чи зміни параметрів. `loading` — похідний стан: `settled.params !== params`, тож під час нового запиту він true без синхронного setState в ефекті. Хук не прив'язаний до компонента: будь-яка функція `(params) => Promise` працює без змін.

### 4. Інтеграція: фільтри → хуки → таблиця й KPI

`src/containers/DashboardContainer.jsx`:

- `useWatch({ control })` читає всю форму — єдине джерело істини, без читання DOM;
- `useDebounce(values, 400)` → `debounced`;
- `useFetch(getCountries, debounced)` → `countries`, `loading`, `error`;
- `useMemo` → `filterCountries(countries ?? [], debounced)` — фільтрація клієнтськи, бо disease.sh не підтримує серверну фільтрацію (лише `?sort=cases`);
- `useMemo` → `aggregateCountries(filtered)` у `src/utils/kpi.js` (суми cases/deaths/active/recovered/population по вибірці) → `buildKpiCards(…, mode)` → картки `KpiCard` з перемикачем `UnitsToggle` (режими `absolute`/`perMillion`);
- `useMemo` → сортування вибірки (`sortKey`/`sortDirection`, `[...filtered].sort(...)` — імутабельно) → таблиця `CountryTable` (7 колонок, сортування з ЛР2).

`src/api/diseaseApi.js` — `getCountries()` (`GET /v3/covid-19/countries?sort=cases`). KPI ЛР2 рахалися з глобальної статистики (`GET /v3/covid-19/all`) — тепер KPI рахуються з вибірки країн, тому контейнери `GlobalStatsContainer` і `CountriesContainer` (з CSS) видалені, а `App.jsx` переписано як композиція `DashboardContainer` із оновленим підзаголовком.

### 5. Скидання фільтрів

Кнопка «Скинути фільтри» (`src/components/FilterPanel/FilterPanel.jsx`, пропс `onReset`) → `handleReset()` у контейнері → `reset()` з react-hook-form: форма повертається до `DEFAULT_VALUES`, помилки валідації зникають, а таблиця й KPI перераховуються для повної вибірки.

### Стани loading / error / empty

Усі стани тепер ідуть з хука `useFetch` і рендеряться через `src/components/StatusMessage/StatusMessage.jsx`:

- `error` — `StatusMessage kind="error"` (`role="alert"`), текст помилки з хука;
- `loading` без даних — «Завантаження даних…»; при повторному завантаженні таблиця лишається з попередніми даними, а нотатка секції показує «Оновлення даних…»;
- `empty` API — «Немає даних»; порожня вибірка за фільтром — «Нічого не знайдено за поточним фільтром» із підказкою скинути фільтри.

## 2. Таблиця критеріїв оцінювання

| Критерій | Бали | Де виконано |
|---|---|---|
| Контрольована форма фільтрів (≥3 поля) | 2 | `src/components/FilterPanel/FilterPanel.jsx` — 4 поля (пошук, континент, мінімум випадків, ліміт); `src/containers/DashboardContainer.jsx` — `useForm` (react-hook-form, `mode: 'onChange'`) + `useWatch({ control })`: значення живуть у стані форми, `register('…')` під'єднує поля, помилки — з `formState.errors`. |
| useDebounce коректно затримує запити | 1 | `src/hooks/useDebounce.js` — таймер на `delay = 400 мс` + cleanup; `src/containers/DashboardContainer.jsx` — `useDebounce(values, DEBOUNCE_DELAY)`, тож `useFetch` активується лише після паузи вводу. |
| useFetch інкапсулює запит + стани, повертає { data, loading, error } | 1 | `src/hooks/useFetch.js` — fetcher + параметри → `{ data, loading, error }`; `loading` похідний (`settled.params !== params`), `cancelled` guard; хук не прив'язаний до компонента. |
| Інтеграція: фільтри → хуки → оновлення таблиці й KPI | 2 | `src/containers/DashboardContainer.jsx` — `useWatch` → `useDebounce` → `useFetch` → `useMemo(filterCountries)` → `aggregateCountries`/`buildKpiCards` (`src/utils/kpi.js`) → `KpiCard` + `UnitsToggle`; та сама вибірка йде в `CountryTable` з сортуванням. |
| Скидання фільтрів | 2 | `src/components/FilterPanel/FilterPanel.jsx` — кнопка «Скинути фільтри» (`onReset`); `src/containers/DashboardContainer.jsx` — `handleReset()` → `reset()` із `DEFAULT_VALUES`. |

## 3. Як запустити

```bash
npm install
npm run dev
npm run build
npm run lint
```

> Додано лише залежність `react-hook-form` (^7.93.0) — її вимагає завдання ЛР3. Стек лишається як у ЛР2 (Vite + React 19).

## 4. Питання до захисту (КОП-практики)

1. **Чому форма — контрольована і чому це важливо?** Єдине джерело істини — стан форми (react-hook-form): значення полів прив'язані до цього стану через `register('…')`, а не до DOM. Тому скидання (`reset()`), валідація (`errors`) і читання (`useWatch`) працюють з одного джерела, без розбіжностей між DOM і станом.
2. **Чому логіка затримки винесена в окремий хук?** Таймер + cleanup потрібен у будь-якому компоненті з пошуком/фільтром; `useDebounce` дає DRY і переюз — контейнер лише викликає `useDebounce(values, 400)`, не знаючи про таймери.
3. **Чому `useFetch` повертає `{ data, loading, error }`?** Компонент-в'юха не містить прямих fetch/таймерів — лише виклики хуків. Запит, стани завантаження й помилка інкапсульовані в хуку, тому presentation-шар лишається рендером умовних блоків. Контракт `(params) => Promise<data>` робить хук придатним для будь-якого запиту.
4. **Чому debounce, а не запит на кожну зміну поля?** `useWatch` бачить кожну натиснуту клавішу; без затримки запит формуватися б на кожному вводі. `useDebounce` перетворює серію швидких змін на один стабільний `debounced` після паузи — і `useFetch`, і `useMemo` активуються лише на ньому.
5. **Чому `loading` похідний (`settled.params !== params`)?** Це derived state: ефект не робить синхронного setState (чиста форма ефекта, без зайвих рендерів). При зміні параметрів `loading` стає true одразу — ще на рендері до виконання ефекта, без проміжного стану.
6. **Чому фільтрація клієнтськи, а не в URL запиту?** API disease.sh підтримує лише `?sort=cases`, без серверних фільтрів за назвою/континентом/випадками/лімітом. Логіка — чиста функція `filterCountries` у `src/utils/filterCountries.js`: без стану, fetch і side-effect, тому її легко перевіряти й переюзати.
7. **Чому `useMemo` для вибірки, KPI й сортування?** Це похідні дані: `filtered` залежить від `[countries, debounced]`, картки — від `[filtered, mode]`, таблиця — від `[filtered, sortKey, sortDirection]`. `useMemo` кешує обчислення й гарантує, що оригінальні масиви не мутуються (`filter`, `map`, `[...filtered].sort`).
8. **Як скидання лишається «єдиним джерелом істини»?** `reset()` з RHF повертає форму до `defaultValues` (`DEFAULT_VALUES`) і скидає помилки; жодне поле не чиститься напряму в DOM. після `reset()` `useWatch` видає нові значення → debounce → новий запит і перерахунок KPI/таблиці.
9. **Який `key` у рядках таблиці і чому?** `countryInfo?.iso3 ?? country` — стабільний ідентифікатор запису (`iso3` буває `null` — тоді назва). Індекс масиву — недопустимий key: при фільтрації й сортуванні позиція рядка змінюється, і React плутає елементи.
10. **Чому хуки не прив'язані до компонента?** `useDebounce(value, delay)` і `useFetch(fetcher, params)` — загальний контракт вхід/вихід без жодного імені компонента чи API-ендпоінта всередині: `useFetch(getCountries, …)` чи будь-яка інша `(params) => Promise` працюють однаково. Це інкапсульування та абстракція: логика — у хуках, представлення — у компонентах.