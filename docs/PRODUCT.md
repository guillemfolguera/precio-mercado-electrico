# Product

## Purpose

**Precio del Mercado Eléctrico** is a free personal portfolio project, without commercial objectives, monetization or SEO. Its focus is the price of electricity in the Spanish day-ahead wholesale market.

## Agreed product vision

The public website must request exclusion from search engine results using `noindex`.

The product combines three broad capabilities:

- Consult the current applicable market price and available day-ahead prices.
- Consult historical prices and their evolution.
- Receive personalized email alerts about the following day's prices.

Alerts are part of the product, not its sole purpose. The current price means the published day-ahead price applicable to the current quarter-hour interval, not a continuously traded intraday quote or a retail electricity tariff.

## Agreed alert behavior

Users can provide an email address, select a time range and choose the days of the week for which they want to receive price information. The selected days are the days the prices apply to; the email is sent after the preceding day's publication has been detected and the data validated.

The email includes:

- The average, minimum and maximum prices within the selected time range.
- The cheapest and most expensive hours within that same range.
- A comparison with the previous day's average over the same time range, indicating whether it is cheaper or more expensive.
- A personalized chart limited to the selected time range.

All metrics are personalized to the user's selection, not calculated over the whole day unless the whole day is selected. Email templates and charts are generated in code using HTML and CSS.

There is no traditional account or password-based login. Email confirmation and secure private links allow users to manage their selected hours and days or unsubscribe. Avoid duplicate alerts and protect subscriber information.

All website and email copy is in Spanish.
