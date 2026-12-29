# Garment Floor Tools

**Offline-first shop-floor tools for garment factories.** Traditional Chinese, English, Bahasa Indonesia, Japanese, and Brazilian Portuguese. The language follows the browser, and the choice is remembered on the device.

- Live site: https://debbyyuan0715.github.io/garment-floor-tools/
- Single-file offline app: https://debbyyuan0715.github.io/garment-floor-tools/offline/
- License: [MIT](./LICENSE)

Other languages: [繁體中文](./README.zh-Hant.md) · [Bahasa Indonesia](./README.id.md) · [日本語](./README.ja.md) · [Português (Brasil)](./README.pt-BR.md)

## Why this exists

Small and mid-sized garment factories often have weak shop-floor Wi-Fi. Supervisors, QC, and line leaders still use printed tables, pocket calculators, and chat messages, often across a language gap between managers and line staff.

This repo replaces fragile spreadsheets with:

- A static reference site built by `python3 build.py` (no pip install).
- One self-contained HTML file, `assets/offline/index.html`, that runs with no network after it is opened. Records stay in the browser `localStorage`.

No external fonts. The offline file makes no network requests. The published reference site keeps its existing analytics tag; the offline tool does not.

## Offline tools

1. **Sewing line balance** — shift time, daily target, SAM, and operators. Shows takt, bottleneck, capacity, balance efficiency, and a pitch chart.
2. **Hourly output board** — hourly output, defects, attainment, efficiency, and a CSV export.
3. **AQL finished-goods check** — ANSI/ASQ Z1.4 / ISO 2859-1 normal single sampling, defect tally, PASS/FAIL, and a printable report.
4. **Fabric roll and trim stock** — roll, dye lot, yards or metres, location, QR labels, and scan or paste.
5. **Backup and terms** — JSON backup/restore and a five-language term list.

## Build and check

```bash
python3 build.py check
python3 build.py --prod
python3 tests/test_calcs.py
```

The offline file is copied as-is to `public/offline/index.html`.

## Standards

Sampling tables follow ANSI/ASQ Z1.4-2003 (R2018) and ISO 2859-1 normal single sampling. Always check the edition named on the purchase order. ISO 2859-1:2026 was published on 2026-01-22.

Fabric weight uses the exact 1959 international yard and avoirdupois pound.

This project contains no internal factory data, buyer names, or internal rates.
