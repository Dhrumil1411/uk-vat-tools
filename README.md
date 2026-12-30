# uk-vat-tools

Zero-dependency UK VAT calculations for JavaScript. Add VAT, remove VAT,
get the VAT portion of a price, and work out a VAT return filing deadline
(1 calendar month + 7 days after the period ends).

## Install

```bash
npm install uk-vat-tools
```

## Usage

```js
import { addVat, removeVat, vatAmount, vatDeadline } from "uk-vat-tools";

addVat(100);        // 120    (20% standard rate)
addVat(100, 5);     // 105    (5% reduced rate)
removeVat(120);     // 100
vatAmount(120);     // 20
vatDeadline("2026-09-30"); // 2026-11-06
```

## API

| Function | Description |
| --- | --- |
| `addVat(net, rate = 20)` | Gross price from a net price |
| `removeVat(gross, rate = 20)` | Net price from a gross price |
| `vatAmount(gross, rate = 20)` | VAT portion of a gross price |
| `vatDeadline(periodEnd)` | Filing/payment deadline for a VAT period |
| `VAT_RATES` | `{ standard: 20, reduced: 5, zero: 0 }` |

Amounts are rounded to 2 decimal places (pence).

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
Good first issues are labelled `good first issue`.

## License

MIT
