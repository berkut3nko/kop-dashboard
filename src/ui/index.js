// Єдина точка входу дизайн-системи: дашборд імпортує UI-компоненти звідси,
// тож у застосунку немає прямих шляхів на файли атомів, молекул та організмів.
// Атоми.
export { default as Badge } from './atoms/Badge/Badge.jsx'
export { default as Button } from './atoms/Button/Button.jsx'
export { default as Card } from './atoms/Card/Card.jsx'
export { default as Input } from './atoms/Input/Input.jsx'
export { default as Select } from './atoms/Select/Select.jsx'
export { default as Spinner } from './atoms/Spinner/Spinner.jsx'
export { default as Table } from './atoms/Table/Table.jsx'

// Молекули.
export { default as FormField } from './molecules/FormField/FormField.jsx'
export { default as SectionHeader } from './molecules/SectionHeader/SectionHeader.jsx'
export { default as StatCard } from './molecules/StatCard/StatCard.jsx'
export { default as StatRow } from './molecules/StatRow/StatRow.jsx'
export { default as ToggleGroup } from './molecules/ToggleGroup/ToggleGroup.jsx'

// Організми.
export { default as DataTable } from './organisms/DataTable/DataTable.jsx'
export { default as FilterPanel } from './organisms/FilterPanel/FilterPanel.jsx'
export { default as StatusMessage } from './organisms/StatusMessage/StatusMessage.jsx'

// Токени як об'єкт для коду (кольори Recharts, значення у скриптах).
export { darkTokens, getTokens, lightTokens } from './tokens.js'