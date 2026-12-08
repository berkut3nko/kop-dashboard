# ЛР 1 — Каркас дашборда: віджети на mock-даних (варіант 8: disease.sh)

**Тема.** Simple dashboard widgets — каркас дашборда з 3–4 простими віджетами на mock-даних.
**Мета.** Навчитися розбивати інтерфейс на компоненти, передавати дані через props, керувати локальним станом (useState) та обробляти події.
**Варіант.** 8 — disease.sh (Епідемстатистика).
**Репозиторій.** https://git.ztu.edu.ua/ipz243_dos/kop-dashboard/-/tree/lab-1

## 1. Що зроблено

Джерело даних для ЛР1 — mock-дані (реальний API ЛР2). У репозиторії замінені шаблонні `App.jsx` та `App.css`; усі шаблонні ассети видалені.

### Віджети

1. **KPI-картка** (`src/components/KpiCard/KpiCard.jsx`, + `KpiCard.css`) — презентаційний компонент.  props: `title`, `value`, `unit?`, `changePct?`, `tone?`. Через props приходить заголовок, значення, мітка зміни (напр. «+2,4 %»), тон (good/bad/neutral). Форматування числа/відсотка — через `src/utils/format.js` (`formatNumber`, `formatPercent`).
2. **Лічильник (Counter)** (`src/components/Counter/Counter.jsx`, + `Counter.css`) — із кнопками «−», «+», «Скинути», зберігає число у власному стані (`useState`). Імутабельні оновлення: `setValue((v) => v - 1)`, скидання: `setValue(initialValue)`.
3. **Перемикач (UnitsToggle)** (`src/components/UnitsToggle/UnitsToggle.jsx`, + `UnitsToggle.css`) — перемикає режим відображення KPI-секції: «Загальні» vs «На 1 млн населення». Пропси: `mode`, `onChange` — controlled-компонент. Стан піднятий до `App`, де потрібна і картка, і перемикач. Умовний рендеринг: активна кнопка (`aria-pressed`), вибір мітки.
4. **Міні-список із фільтром** (`src/components/FilteredList/FilteredList.jsx`, + `FilteredList.css`) — статичний список країн (8 записів) + випадаючий список категорій (континент). Фільтр у локальному стані; категорії добираються через `new Set(...)`. Умовні підписи (`Америка`, `Азія`, `Європа`) — через локальний словник; ключ — `iso3` (або назва, якщо `iso3` відсутній). Привід порожньому фільтрі показує «Немає записів…».

### Похідні дані

- `src/data/mockData.js` — mock-дані ЛР1 у тій же формі, що й відповіді disease.sh API: `mockGlobal` (форма `GET /v3/covid-19/all`), `mockCountries` (форма `GET /v3/covid-19/countries`).
- `src/utils/kpi.js` — `buildKpiCards(global, mode)`: 4 картки (випадки, смерті, активні, одужали) з `changePct` і `tone`; у режимі `perMillion` значення діляться на `population` (×10⁶).
- `src/utils/format.js` — `formatNumber`, `formatPercent` (uk-UA).

### Композиція

`src/App.jsx` збирає дашборд: шапка → секція KPI (`UnitsToggle` + сітка `KpiCard`) → секція `Counter` → секція `FilteredList`. Lifting state up: `mode` у `App`, передача через props; `FilteredList` зберігає свій стан локально, і не піднімає його вище.

## 2. Таблиця критеріїв оцінювання

| Критерій | Бали | Де виконано |
|---|---|---|
| Проєкт на Vite запускається, структура папок охайна | 2 | Vite + React 19 (`package.json`, `vite.config.js`); структура `src/components/<Name>/<Name>.jsx+<Name>.css`, `src/data`, `src/utils`; `npm run build` / `npm run lint` проходять без помилок. |
| Структура компонентів вірна | 2 | Кожен віджет — окремий компонент у окремому файлі (`KpiCard`, `Counter`, `UnitsToggle`, `FilteredList`); `KpiCard` і `UnitsToggle` — презентаційні (без стану); `Counter` і `FilteredList` — утримують свій стан там, де його треба; `mode` — у `App`, бо треба і перемикачеві, і карткам. |
| Чистота коду, іменування, декомпозиція, key, імутабельність | 2 | PascalCase компоненти; списки рендеряться з постійними `key` (`card.id`; `iso3 ?? country`); стан оновлюється імутабельно (`setValue((v) => v - 1)`; нові масиви через `map`/`filter`; `buildKpiCards` — нові об'єкти); без `console.log` і мертвого коду; UI — українською. |
| Організація даних вірна | 2 | Mock-дані у `src/data/mockData.js` (форма, як у API); побудова похідних у `src/utils/kpi.js`; дані доходять через props; `FilteredList` не читає даних сам, а отримує `items`. |

## 3. Як запустити

```bash
npm install
npm run dev
npm run build
npm run lint
```

## 4. Питання до захисту (КОП-практики)

1. **Декомпозиція UI на компоненти?** Секція KPI збирається з 4 `KpiCard`, а не з одного великого блока: `App` читається як опис структури дашборду.
2. **Single responsibility?** `KpiCard` — лише презентація одного показника; `Counter` — стан одного лічильника; `FilteredList` — стан фільтра і власного списку; `UnitsToggle` — показ режиму і виклік onChange.
3. **Presentational-компоненти?** `KpiCard` і `UnitsToggle` не змінюють стан — отримують props і рендерять через JSX (`{unit ? ... : null}`, `aria-pressed`).
4. **Props як контракт?** `KpiCard` знає лише `title`, `value`, `unit?`, `changePct?`, `tone?` — нічого немає про mockGlobal або population; це у App і utils.
5. **Композиція.** Дашборд збирається з вкладань у App; компонентів немає в одному файлі.
6. **Перевикористання компонента.** `KpiCard` рендерить 4 різні картки з різними props без дублювання коду.
7. **Lifting state up.** Стан `mode` — у `App`, бо треба і перемикачу, і карткам (`buildKpiCards(mockGlobal, mode)`); не належить перемикачу, що не має власного стану.
8. **Односпрямований потік даних.** Дані течуть вниз: `mockGlobal/mockCountries` (`App`) → props → презентаційні компоненти; вверх — лише callback `onChange=setMode`.
9. **Controlled inputs.** `UnitsToggle` і `<select>` у `FilteredList` мають `value` від батьківського компонента і сигнали з `onChange`.
10. **Імутабельні оновлення стану.** `Counter`: `setValue((v) => v - 1)`; `FilteredList`: `setCategory(event.target.value)`; картки — нові об'єкти через `map` у `buildKpiCards`.
