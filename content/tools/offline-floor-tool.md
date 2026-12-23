---
title: 成衣現場工具（離線版）
slug: offline-floor-tool
category: tools
description: 單一 HTML 的離線現場工具：產線平衡、小時產量、AQL 抽檢、布捲盤點與本機備份。資料只存在瀏覽器，不會上傳。
updated: 2026-12-23
affiliate:
sources:
  - ISO 2859-1:2026，Sampling procedures for inspection by attributes — Part 1（第三版，2026-01-22 出版，取代 ISO 2859-1:1999 及其修正） | https://www.iso.org/standard/85464.html | 2026-12-23
  - ASQ/ANSI Z1.4-2003 (R2018)：Sampling Procedures and Tables for Inspection by Attributes | https://asq.org/quality-press/display-item?item=T1164 | 2026-12-23
  - NIST Guide to the SI, Appendix B.8：yard (yd) → meter，精確係數 9.144×10⁻¹ | https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8 | 2026-12-23
---
**開啟 [成衣現場工具（離線版）](/offline/)**，即可在瀏覽器裡使用產線平衡、小時產量、AQL 抽檢、布捲盤點與備份。整份工具是單一 HTML 檔，樣式與程式都寫在頁內，第一次打開後可離線使用。資料只存在這台裝置的瀏覽器，不會上傳。

English: open the offline floor tool for line balancing, hourly output, AQL inspection, fabric-roll inventory, and local backup. Data stays on this device. Bahasa Indonesia: buka alat lantai garmen versi luring untuk keseimbangan lini, output per jam, inspeksi AQL, stok gulungan kain, dan cadangan lokal.

## 這個工具能做什麼

- **產線平衡**：輸入班別工時、目標日產量與各站 SAM，找出瓶頸並畫出山積圖。
- **小時產量**：依時段記錄實際產出與不良數，顯示達成率、效率與燈號，並可匯出 CSV。
- **AQL 抽檢**：依批量查出樣本數與允收／拒收數，現場點選瑕疵後給出 PASS／FAIL，並可列印報告。
- **布捲盤點**：記錄捲號、缸號、碼數或公尺、儲位，支援掃碼與 QR 標籤列印。
- **備份／術語**：把本機紀錄匯出成 JSON，或匯入先前的備份；並附現場常用三語術語。

## 使用方式

- 用手機或電腦打開 [離線工具頁](/offline/)，或直接開 `/garment-floor-tools/offline/index.html`。
- 第一次載入完成後，可把這一頁加到主畫面或加入書籤，之後沒有網路也能開。
- 換裝置或清瀏覽器資料前，先到「備份／術語」匯出 JSON。

> 抽樣試算供現場對照，不是驗貨判定。合約與買方手冊寫的標準版本為準；ISO 2859-1:2026 已出版，若訂單指定該版，必須核對該版原文。本站不含任何工廠內部資料。

## 和本站其他頁的差別

本站的 [克重換算](/tools/gsm-oz-converter/) 與 [AQL 抽樣說明](/qc/aql-sampling-level-ii/) 是可查證來源的說明頁。離線版把多個現場作業收在同一個本機工具裡，方便產線上沒有網路時使用。兩者都只做公開公式與業界常用作法，不能取代正式標準原文。
