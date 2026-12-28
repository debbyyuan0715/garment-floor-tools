# Garment Floor Tools (成衣現場工具 / Alat Lantai Produksi Garmen)

**100% offline-first, zero-cloud, trilingual (English / Traditional Chinese / Bahasa Indonesia) shop-floor tools for garment factories across Southeast Asia.**

- **Live Trilingual Reference Site**: https://debbyyuan0715.github.io/garment-floor-tools/
- **Single-File Offline App (save and run anywhere)**: https://debbyyuan0715.github.io/garment-floor-tools/offline/
- **License**: [MIT License](./LICENSE) — free to use, modify, self-host, and distribute.

---

## Why This Exists

Small and mid-sized garment factories in Indonesia and across Southeast Asia rarely have reliable shop-floor Wi-Fi, let alone enterprise ERP subscriptions. Supervisors, QC inspectors, and line leaders rely on printed tables, pocket calculators, and ad-hoc chat messages—often across language barriers between Mandarin-speaking managers and Bahasa Indonesia–speaking line staff.

**Garment Floor Tools** replaces fragile spreadsheets and cloud lock-in with a **single, self-contained HTML file** (`assets/offline/index.html`) and a zero-dependency static reference site:

- **Zero cloud, zero telemetry, zero login**: No external CDNs, no external fonts, no analytics, no servers. Open `index.html` directly from a phone or laptop—even in airplane mode—and every record stays strictly in the device's own `localStorage`.
- **Trilingual by design**: Traditional Chinese, English, and Bahasa Indonesia live side-by-side so Taiwanese/Chinese managers and Indonesian floor teams read the exact same numbers, defect terms, and formulas.
- **Public standards only**: Built strictly on published industrial standards (ANSI/ASQ Z1.4-2003 (R2018), ISO 2859-1:1999, 1959 international yard/pound definitions, standard line-balancing math). Contains zero proprietary factory data, client names, or internal rates.

---

## Included Tools (Offline Single-File Suite)

1. **Sewing Line Balancing Calculator (車縫產線平衡試算)**
   - Inputs: shift hours, daily output target, per-station SAM (seconds or minutes), operator headcount.
   - Outputs: Takt time, station cycle time, highlighted bottleneck station, projected hourly/daily capacity, line balance efficiency (%), balance loss (%), and staffing rebalance hints.
   - Renders a responsive pure-SVG Pitch Diagram with a red dashed Takt line and built-in 8-station sample data.

2. **Hourly Production & Efficiency Board (小時產量與效率看板)**
   - Tracks hourly output, defect counts, and downtime notes per line/style.
   - Calculates hourly attainment, cumulative output, efficiency %, and color-coded status (≥100% green, ≥90% yellow, <90% red).
   - Stores multi-day/multi-line records locally and exports UTF-8 BOM CSV files ready for Excel.

3. **ANSI/ASQ Z1.4 AQL Finished-Goods Inspection & Printable Report (AQL 成品抽檢與列印報告)**
   - Implements General Inspection Levels I / II / III (Normal Single Sampling) for AQL 0.65, 1.0, 1.5, 2.5, 4.0, and 6.5, including arrow rules (↓/↑) and 100% inspection fallback when sample size ≥ lot size.
   - Built-in garment defect counter (Critical / Major / Minor, customizable) with instant PASS/FAIL verdict and `@media print` PDF/paper report output.

4. **Fabric Roll & Trim QR Inventory (布捲／輔料 QR 盤點表)**
   - Logs roll/lot ID, dye lot, item/spec/color, quantity with instant yard ⇄ meter conversion (`1 yd = 0.9144 m`), bin location, and notes.
   - Includes a pure-JS offline QR code generator (Version 1–10, Error Correction M) for `ROLL|id|dyelot|yd|bin` printable labels, plus scanner support via `BarcodeDetector`, Bluetooth barcode guns, or manual paste.

---

## Build & Verify Locally

Requires only **Python 3** (standard library, no `pip install`) for the static site and **Node.js** for verification tests:

```bash
# Validate every reference page has required metadata and sources
python3 build.py check

# Build static site into public/
python3 build.py --prod

# Verify GSM/oz conversion and AQL lookup math against known reference values
python3 tests/test_calcs.py
```

The single-file offline suite lives at `assets/offline/index.html` and is copied verbatim to `public/offline/index.html` during build.

---

## Standards & Accuracy Notes

- Sampling tables follow **ANSI/ASQ Z1.4-2003 (R2018)** and **ISO 2859-1:1999** Normal Single Sampling. Always verify against the exact standard revision specified in your purchase order (note: ISO 2859-1:2026 was published on 2026-01-22).
- Fabric weight conversions (GSM ⇄ oz/yd²) use the exact 1959 international yard and avoirdupois pound definitions.

---

## Contributing & License

Issues, Bahasa Indonesia / English / Chinese terminology refinements, and additional offline floor calculators are welcome via GitHub Issues or Pull Requests.

Released under the **MIT License** — see [LICENSE](./LICENSE).
