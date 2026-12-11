# Amer Karim - Sequences and Series

The sequences chapter of the Thanawiya algebra course as a working page: the nth term and the sum of an
arithmetic sequence, the same for a geometric one, the infinite sum when the ratio is smaller than one,
which position a given value sits at, and the arithmetic and geometric means.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **Arithmetic**: `a_n = a1 + (n-1) d` and `S_n = n/2 (2 a1 + (n-1) d)`, with the first terms printed
  so the sequence itself is visible, and a negative common difference handled.
- **Geometric**: `a_n = a1 r^(n-1)` and `S_n = a1 (r^n - 1)/(r - 1)`, with the ratio of one treated as
  plain addition.
- **The infinite sum** `a1/(1-r)`, refused when the ratio is one or bigger, which is exactly the case
  where it does not exist.
- **Which term**: give a value and the tool says which position it is, or says plainly that it never
  appears, for both kinds of sequence.
- **The means**: the arithmetic mean and the geometric mean of two numbers.
- Refusals: a position that is not a whole number from 1 up, a zero common difference where a position
  is being looked for, and text that is not a number all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/sequences.test.mjs` - the suite.

## License

MIT, Amer Karim.