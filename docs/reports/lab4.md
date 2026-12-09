# ЛР 4 — React Router, дрілдаун, Context (варіант 8: disease.sh)

**Тема.** Багатосторінковий дашборд з React Router (v7), дрілдаун на сторінку деталей та усунення prop drilling через React Context.
**Мета.** Навчитися будувати багатосторінковий інтерфейс за допомогою React Router, реалізувати дрілдаун (перехід зі списку до деталей елемента) та усунути prop drilling через React Context для глобальних станів (тема оформлення).
**Варіант.** 8 — disease.sh (Епідемстатистика).
**Репозиторій.** https://git.ztu.edu.ua/ipz243_dos/kop-dashboard/-/tree/lab-4

## 1. Що зроблено

### 1. Налаштування роутера (React Router v7)

`src/main.jsx` — обгортка застосунку в `BrowserRouter` з `ThemeProvider` на рівні застосунку. `src/App.jsx` — маршрутизація через `Routes` та `Route`: маршрути `/` (головна сторінка дашборду) та `/country/:iso3` (сторінка деталей країни), а також `path="*"` для 404 (сторінка не знайдено). Навігація виконується через `NavLink` (`src/App.jsx`) без перезавантаження сторінки.

### 2. Сторінки як компоненти

- `src/pages/DashboardPage.jsx` — головна сторінка: рендерить `DashboardContainer` (контейнер дашборду з ЛР3).
- `src/pages/CountryPage.jsx` — сторінка деталей країни: параметр `iso3` з `useParams()` (`react-router`), завантаження даних через `useFetch(getCountry, iso3)` (`src/api/diseaseApi.js` — новий запит `GET /v3/covid-19/countries/{iso3}`), розширена інформація про країну (випадки, смерті, одужали, активні, критичні, тести, населення, показники на 1 млн, коди ISO2/ISO3, ID), та посилання «← Назад до дашборду» через `Link`.
- `src/pages/NotFoundPage.jsx` — сторінка 404 для неіснуючих маршрутів (`path="*"`): повідомлення «404 — Сторінку не знайдено» та посилання на головну через `Link`.

### 3. Дрілдаун: перехід зі списку на деталі

`src/components/CountryTable/CountryTable.jsx` — кожен рядок таблиці країн тепер клікабельний (якщо є `countryInfo.iso3`): назва країни обгорнута в `Link` (`react-router`) на маршрут `/country/${iso3}`. Клік по назві → перехід на сторінку деталей (`CountryPage`), де параметр `iso3` береться з URL через `useParams()`.

### 4. Тема через Context

`src/context/ThemeProvider.jsx` — провайдер теми з `useState` (`light`/`dark`) та функцією `toggleTheme()`. `src/context/useTheme.js` — хук `useTheme()` для доступу до контексту (`createContext` + `useContext`).

`src/App.jsx` — перемикач теми (кнопка 🌙/☀️ у хедері) викликає `toggleTheme()` з `useTheme()`; клас `.app--dark` змінює CSS-змінні (`--bg`, `--surface`, `--text`, тощо) у `src/App.css`, тому оформлення змінюється на всіх сторінках без передавання props.

### 5. Фільтри через Context (за потреби)

`src/context/FiltersProvider.jsx` — провайдер для активних фільтрів (пошук, континент, мінімум випадків, ліміт) через `createContext`. `src/context/useFilters.js` — хук `useFilters()` для доступу. Провайди обгортають дерево на рівні, де фільтри потрібні (у ЛР4 фільтри лишаються локальними у `DashboardContainer`, але структура Context готова для розширення).

### 6. Обробка неіснуючого id

`src/api/diseaseApi.js` — `getCountry(iso3)` кидає помилку при HTTP 404 (`Країну не знайдено`). `src/hooks/useFetch.js` обробляє помилки → `src/pages/CountryPage.jsx` рендерить `StatusMessage kind="error"` при помилці завантаження. Для неіснуючих маршрутів (не `/country/:iso3`, а довільний URL) — маршрутизація `path="*"` → `NotFoundPage`.

## 2. Таблиця критеріїв оцінювання

| Критерій | Бали | Де виконано |
|---|---|---|
| Налаштований React Router, маршрути `/` та `/item/:id` | 2 | `src/main.jsx` — `BrowserRouter`; `src/App.jsx` — `Routes` з `Route path="/"` (DashboardPage) та `Route path="/country/:iso3"` (CountryPage); `src/pages/DashboardPage.jsx`, `src/pages/CountryPage.jsx` — сторінки як компоненти. |
| Дрілдаун зі списку на деталі через параметр маршруту | 1 | `src/components/CountryTable/CountryTable.jsx` — `Link to={/country/${iso3}}` у кожному рядку; `src/pages/CountryPage.jsx` — `useParams()` читає `iso3` з URL. |
| Сторінка деталей із розширеною інформацією + «Назад» | 2 | `src/pages/CountryPage.jsx` — `CountryDetail` з метриками (випадки, смерті, одужали, активні, критичні, тести, населення, на 1 млн, коди ISO2/ISO3, ID); `Link to="/"` для повернення на головну. |
| ThemeContext + робочий перемикач теми на всіх сторінках | 2 | `src/context/ThemeProvider.jsx` — провайдер з `useState` і `toggleTheme()`; `src/context/useTheme.js` — хук `useContext`; `src/App.jsx` — кнопка перемикача, клас `.app--dark` у `src/App.css` змінює CSS-змінні на всіх сторінках. |
| Обробка неіснуючого id | 1 | `src/api/diseaseApi.js` — `getCountry` кидає помилку при 404; `src/hooks/useFetch.js` → `error`; `src/pages/CountryPage.jsx` — `StatusMessage kind="error"`; `src/App.jsx` — `Route path="*"` → `NotFoundPage` для неіснуючих маршрутів. |

## 3. Як запустити

```bash
npm install
npm run dev
npm run build
npm run lint
```

> Додано лише залежність `react-router` (^7) — її вимагає завдання ЛР4. Стек лишається як у ЛР3 (Vite + React 19, react-hook-form).

## 4. Питання до захисту (КОП-практики)

1. **Чому маршрути — це компоненти, а не URL-строки?** У React Router кожен маршрут (`/`, `/country/:iso3`) відображається на компонент-сторінку (`DashboardPage`, `CountryPage`). Це дозволяє кожному маршруту мати власний стан, логіку завантаження даних (хуки), події та рендер — маршрути стають «композиційними блоками» застосунку.
2. **Чому параметр `iso3` береться з URL через `useParams()`, а не через props?** URL — це стан застосунку (декларація «яка країна вибранa»). `useParams()` читає параметр з URL без prop drilling через дерево; будь-який компонент на сторінці `/country/:iso3` може прочитати `iso3` без передачі props від батька.
3. **Чому тема через Context, а не через props?** Тема — глобальний стан (потрібен у хедері, на всіх сторінках). `ThemeProvider` на рівні застосунку надає тему через `useContext` будь-якому нащадку без передавання props через кожен рівень (`<App theme={...} />` → `<Header theme={...} />` → ...). Це усунення prop drilling.
4. **Чому провайди обгортають дерево через children?** `<ThemeProvider>{children}</ThemeProvider>` — композиційний патерн: провайдер не знає, що всередині; він лише «надає контекст» усім нащадкам. Це inversion of control: дерево компонентів компонується ззовні, провайди визначають, які глобальні стані доступні.
5. **Чому дрілдаун через `Link`, а не через `onClick` + програмна навігація?** `Link` (`react-router`) — декларативна навігація: HTML-посилання з підтримкою кліка мишею, середньої кнопки, Ctrl+Click (новa вкладка). `Link to="/country/USA"` → React Router змінює URL без перезавантаження, але поведінка лишається «звичайним посиланням».
6. **Чому обробка 404 через `path="*"`?** Маршрут `path="*"` — catch-all: він спрацьовує для будь-якого URL, який не збігся з попередніми маршрутами. Це гарантує, що користувач ніколи не побачить «порожню» сторінку — завжди є або сторінка деталей, або 404.
7. **Чому `useFetch(getCountry, iso3)` у CountryPage, а не у DashboardContainer?** Кожна сторінка завантажує власні дані: `DashboardContainer` — список країн (`getCountries`), `CountryPage` — деталі однієї країни (`getCountry`). Це розділення відповідальності: кожна сторінка — самодостатній модуль із власним запитом, станом loading/error та рендером.
8. **Чому CSS-змінні для теми, а не інлайнові стилі?** CSS-змінні (`--bg`, `--surface`, `--text`) визначені у `:root` (`src/index.css`) для світлої теми та перевизначаються у `.app--dark` (`src/App.css`) для темної. Усі компоненти читають змінні (`var(--bg)`), тому зміна класу на `<div class="app app--dark">` миттєво змінює оформлення всього застосунку без JS-рендеру.
9. **Чому фільтри можна винести в Context, але не винесені у ЛР4?** Фільтри лишаються локальними у `DashboardContainer` (стан форми RHF + `useDebounce`), бо вони потрібні лише на головній сторінці. Але структура `FiltersProvider` + `useFilters()` готова: якщо фільтри стануть потрібні на інших сторінках, достатньо обгорнути дерево в провайдер — без рефакторингу компонентів.
10. **Як React Router працює з історією браузера?** `BrowserRouter` слухає подію `popstate` (клік «назад»/«вперед», зміна URL через історію). При зміні URL React Router знаходить відповідний `Route` і рендерить його компонент. Тому навігація через `Link` або кнопки браузера оновлює UI без перезавантаження сторінки.