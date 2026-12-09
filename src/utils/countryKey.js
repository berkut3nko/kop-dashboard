// Ключ країни: код iso3, а коли його немає у відповіді API, назва країни.
// Той самий ключ использовать у списку обраного, у таблиці, у маршруті
// /country/:iso3 і в адресі посилання, тобто ключ стабільний між частинами застосунку.
export function countryKey(country) {
  return country?.countryInfo?.iso3 ?? country?.country ?? ''
}