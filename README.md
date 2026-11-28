# Monthly

A calendar with the date math written by hand: month grids for either week start, ISO week numbers, Easter by the Gregorian algorithm, nth and last weekday rules, day ranges and business days. All dates are UTC ISO strings, so nothing shifts with the local time zone.

Holidays and events are a sample for an imaginary country.

## Run

```
npm test
npm start   # http://localhost:8824
```

## Layout

- `src/cal.js` date math
- `src/events.js` holiday rules and sample events
- `app.js` calendar page
- `tests/` node:test suite

![light](docs/screenshots/month.png)
![dark](docs/screenshots/range-dark.png)
