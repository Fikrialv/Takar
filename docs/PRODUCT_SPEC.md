# Takar
Source: CASC master prompt v1.2 §5.1 and §3–6. Original PDF not attached. Engine uses synthetic fixture, inspect `src/config.mjs` and `src/engine.mjs`.

Fixture:
```json
{
  "ref": "ORD-001",
  "quantity": 500,
  "price": 40000,
  "material": 15000,
  "labor": 7000,
  "overhead": 3000,
  "extra": 5000,
  "outsourced": 150,
  "dp": 30,
  "cash": 5000000,
  "capacity": 350,
  "external": 150,
  "deadline": "2027-01-15",
  "threshold": 25
}
```
Output: Quotation & feasibility summary. No real decisions/actions.
