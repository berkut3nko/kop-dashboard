# ЛР 6 - Дизайн-система та Storybook (варіант 8: disease.sh)

**Тема.** Створення власної бібліотеки UI-компонентів на дизайн-токенах з атомарною структурою та документацією у Storybook, перебудова дашборду виключно на цих компонентах.
**Мета.** Навчитися виділяти повторювані елементи інтерфейсу у власну бібліотеку UI-компонентів з єдиними дизайн-токенами та документувати їх у Storybook. Результат — дашборд, перебудований на власну дизайн-систему.
**Варіант.** 8, disease.sh (епідемічна статистика).
**Репозиторій.** https://git.ztu.edu.ua/ipz243_dos/kop-dashboard/-/tree/lab-6

## 1. Що зроблено

### 1. Дизайн-токени

У src/ui/tokens.css описано CSS-змінні для двох тем: світла (--color-primary, --color-danger, --color-surface, --color-text, --color-border тощо) та темна через клас [data-theme="dark"]. У src/ui/tokens.js експортовано відповідні JS-об'єкти lightTokens і darkTokens та функцію getTokens(isDark), що повертає потрібний об'єкт. Усі візуальні константи (кольори, типографіка, відступи, радіуси, тіні) визначені лише тут — у компонентах немає «магічних» значень. Тема перемикається через src/store/theme.js, який ставить клас на кореневий елемент, тому CSS-змінні працюють на всіх сторінках.

### 2. Бібліотека компонентів

Створено 15 переюзабельних UI-компонентів у src/ui/:

**Atoms (src/ui/atoms/):**
- Badge — варіанти через variant (success, danger, warning, info), size (sm, md)
- Button — variant (primary, secondary, danger, ghost), size (sm, md, lg), disabled
- Card — children, padding
- Input — type, placeholder, error, value, onChange
- Select — options, value, onChange
- Spinner — size
- Table — columns, data, renderRow

**Molecules (src/ui/molecules/):**
- FormField — label, error, children (обгортає Input/Select)
- SectionHeader — title, subtitle, children (дії праворуч)
- StatCard — label, value, icon, trend
- StatRow — items[], column (рядок KPI-показників)
- ToggleGroup — options, active, onChange (перемикач)

**Organisms (src/ui/organisms/):**
- DataTable — columns, data, sortKey, sortDirection, onSort, renderRow
- FilterPanel — fields[], onSubmit, onReset (панель фільтрів)
- StatusMessage — status (loading, error, empty), message

Кожен компонент приймає всі дані через props і не знає про дашборд, менеджер стану чи API.

### 3. Атомарна структура

Організація за atomic design:
- **atoms** — найпростіші елементи без залежностей від інших UI-компонентів
- **molecules** — комбинація atom-ів (FormField обгортає Input, StatCard використовує Card, ToggleGroup будується з Button)
- **organisms** — складні блоки (DataTable використовує Table, FilterPanel використовує FormField, StatusMessage використовує Spinner)

Усі компоненти експортовано через src/ui/index.js як публічний API бібліотеки.

### 4. Storybook

Підключено Storybook 11.0.3 через .storybook/main.js та .storybook/preview.js. Для кожного компонента написано story з демонстрацією варіантів та станів:
- Badge.stories.jsx — усі варіанти variant, size
- Button.stories.jsx — variant, size, disabled
- Card.stories.jsx — children
- Input.stories.jsx — різні type, error стан
- Select.stories.jsx — options
- Spinner.stories.jsx — size
- Table.stories.jsx — columns, data
- FormField.stories.jsx — label, error
- SectionHeader.stories.jsx — title, actions
- StatCard.stories.jsx — label, value, trend
- StatRow.stories.jsx — items
- ToggleGroup.stories.jsx — options, active
- DataTable.stories.jsx — sort
- FilterPanel.stories.jsx — fields
- StatusMessage.stories.jsx — loading, error, empty

Storybook запускається командою npm run storybook.

### 5. Рефакторинг дашборду

Головна сторінка (src/pages/DashboardPage.jsx) та сторінка деталей (src/pages/CountryPage.jsx) перебудовані виключно на компонентах дизайн-системи:
- src/containers/DashboardContainer.jsx використовує StatRow, DataTable, FilterPanel (через контейнер), ToggleGroup, StatusMessage
- src/containers/ChartSection.jsx використовує SectionHeader, ToggleGroup, StatusMessage
- src/containers/CountryTimelineContainer.jsx використовує SectionHeader, ToggleGroup, StatusMessage
- src/containers/FilterPanelContainer.jsx будує fields масив і передає у ui FilterPanel
- src/containers/FavoritesPanel.jsx використовує Card, Badge, Button
- src/pages/CountryPage.jsx використовує Card, Badge, Button, StatCard

Видалено старі дубльовані компоненти: src/components/ChartTypeToggle, CountryTable, FilterPanel, FavoriteButton, KpiCard, StatusMessage, UnitsToggle — їх місце зайняли ui-компоненти. Прибрано дубльований інлайн-CSS: усі стилі у *.css файлах ui-компонентів, що читають токени.

Поведінка не зламана: фільтри, дебаунс, графік Recharts, обране, тема працюють як і раніше.

## 2. Таблиця критеріїв оцінювання

| Критерій | Бали | Де виконано |
|---|---|---|
| Переїзд на власну дизайн систему | 10 | src/ui/tokens.css (CSS-змінні для світлої/темної тем), src/ui/tokens.js (JS-об'єкти lightTokens, darkTokens, getTokens). Усі 15 UI-компонентів у src/ui/atoms, src/ui/molecules, src/ui/organisms читають лише токени. Дашборд перебудований на цих компонентах: DashboardContainer, ChartSection, CountryTimelineContainer, FilterPanelContainer, FavoritesPanel, CountryPage. Старі дубльовані компоненти видалено. |
| Переїзд на кастомну готову дизайн систему | 5 | Не виконано — реалізовано власну дизайн-систему (вищий критерій). |

## 3. Вимоги

- **Усі візуальні константи — лише через токени.** Виконано: src/ui/tokens.css та tokens.js — єдине джерело. У жодному ui-компоненті немає «магічних» значень кольорів чи відступів.
- **Кожен UI-компонент — переюзабельний, без прив'язки до даних дашборду.** Виконано: усі компоненти приймають дані через props, не імпортують store чи API.
- **Мінімум 5–6 компонентів, покритих story.** Виконано: 15 компонентів, для кожного є .stories.jsx файл.
- **Дашборд зібраний з компонентів бібліотеки; поведінка не зламана.** Виконано: контейнери та сторінки використовують лише ui-компоненти; build і lint проходять, фільтри/графік/обране/тема працюють.
- **Consistency: однакові кнопки/картки/відступи по всьому застосунку.** Виконано: однакові токени для всіх компонентів, однакові відступи через --spacing-*, однакові кнопки через Button.

## 4. Як запустити

```bash
npm install        # встановити залежності
npm run dev        # запустити dev-сервер (localhost:5173)
npm run storybook  # запустити Storybook (localhost:6006)
npm run build      # побудувати production-білд
npm run lint       # перевірити код (oxlint)
```

## 5. Питання для захисту

**1. Що таке дизайн-токени і де вони зберігаються у проєкті?**
Дизайн-токени — це іменовані константи для візуальних властивостей (кольори, шрифти, відступи, радіуси, тіні). У проєкті вони зберігаються у src/ui/tokens.css як CSS-змінні та у src/ui/tokens.js як JS-об'єкти. Це єдине джерело істини: жоден компонент не визначає власні кольори чи відступи.

**2. Як реалізовано переключення між світлою та темною темою?**
Тема зберігається у менеджері стану (src/store/dashboardStore.js) і перемикається дією toggleTheme. src/store/theme.js ставить клас [data-theme="dark"] на кореневий елемент. CSS-змінні в tokens.css мають два набори: базові (світла тема) та перезаписані в [data-theme="dark"] (темна тема). Усі компоненти читають змінні через var(--color-*), тому автоматично отримують потрібні значення.

**3. Яка структура атомарного дизайну і як вона організована тут?**
Atomic design поділяє UI на atoms (найпростіші елементи: Button, Input), molecules (комбінація atom-ів: FormField обгортає Input), organisms (складні блоки: FilterPanel, DataTable). У проєкті: src/ui/atoms/, src/ui/molecules/, src/ui/organisms/. Кожен рівень залежить лише від нижчих.

**4. Навіщо Storybook і що в ньому є?**
Storybook — інструмент для документації та розробки UI-компонентів ізолéно від застосунку. Тут є stories для всіх 15 компонентів з демонстрацією варіантів (Button: primary/secondary/danger, Badge: success/danger/warning, Input: error стан тощо). Це публічний API бібліотеки: розробник бачить, які props підтримує компонент і як він виглядає.

**5. Чому контейнери не можуть напряму використовувати ui-компоненти, а лише через props?**
UI-компоненти мають бути презентаційними: вони приймають дані через props і не знають про дашборд. Контейнери (напр. FilterPanelContainer) читають стан через селектори, обчислюють fields масив і передають у ui FilterPanel як props. Це відділяє презентацію від даних і робить компоненти переюзабельними.

**6. Що таке ToggleGroup і де він використовується?**
ToggleGroup (src/ui/molecules/ToggleGroup) — перемикач з набором опцій. Приймає options[], active, onChange. Використовується для вибору типу графіка (line/bar) у ChartSection і CountryTimelineContainer, а також для перемикання режиму показників. раніше були окремі компоненти ChartTypeToggle та UnitsToggle — тепер один універсальний ToggleGroup.

**7. Як DataTable відрізняється від Table?**
Table (atom) — базова таблиця: columns, data, renderRow. DataTable (organism) — розширена таблиця з сортуванням: sortKey, sortDirection, onSort. DataTable обгортає Table і додає заголовки-кнопки для сортування. На дашборді використовується DataTable, тому рядки можна сортувати.

**8. Чи зламалася поведінка після рефакторингу?**
Ні. Фільтри працюють через FilterPanelContainer, який будує fields масив і передає у ui FilterPanel. Дебаунс лишився у src/hooks/useDebounce.js. Графік Recharts у src/components/CountriesChart не змінювався (він залишається в src/components, бо читає тему зі store). Обране працює через toggleFavorite у менеджері стану. Build і lint проходять без помилок.

**9. Чому CountryTable і KpiCard видалено, а DataTable і StatCard лишились?**
CountryTable був дублем DataTable з жорстко зашитими колонками країни — тепер DataTable універсальний і приймає columns через props. KpiCard був дублем StatCard — StatCard універсальніший (label, value, icon, trend). Видалені старі компоненти замінено ui-версіями, дашборд перебудовано на них.

**10. Який публічний API бібліотеки і як його імпортувати?**
Усі компоненти експортовано через src/ui/index.js. Імпорт: `import { Button, Card, DataTable, FilterPanel } from '../../ui'` (або `@/ui` якщо налаштовано). Це єдиний вхід — не треба знати внутрішню структуру atoms/molecules/organisms.