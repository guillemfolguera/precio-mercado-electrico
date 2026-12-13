# Market data

## Agreed source and coverage

- Source: OMIE, Spanish day-ahead electricity market.
- Source files: official `marginalpdbc` files, accessed by direct HTTP download rather than scraping rendered HTML.
- Geographical scope: Spain.
- Historical coverage starts on 2026-01-01.
- Retain original 15-minute market price observations, in EUR/MWh.
- Check availability of newly published prices every ten minutes, 24/7.

Official source directory: https://www.omie.es/es/file-access-list

These are confirmed wholesale day-ahead market results, not forecasts or final retail electricity prices. Intraday market prices are outside the agreed data scope. Exceptional source corrections may occur; the day-ahead price does not ordinarily change as a result of intraday trading.

## Calculation principles

Original quarter-hour observations support hourly, daily, weekly, monthly and yearly time-based averages, as well as minimum and maximum calculations. A time-based average is not an average weighted by a customer's actual electricity consumption.

Personalized email statistics and charts are calculated from the selected time range. Comparisons with the previous day use the same local time range on both dates.

Use Spain's mainland market time (`Europe/Madrid`) when interpreting market dates and hours. Ordinary days have 96 quarter-hour intervals; daylight-saving transitions may have 92 or 100. Preserve original observations and do not treat absent data as a zero price. Negative prices are valid market observations.
