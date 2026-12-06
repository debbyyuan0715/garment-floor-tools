---
title: 布料克重換算：GSM 與 oz/yd²
slug: gsm-oz-converter
category: tools
description: 把布料克重在公制 GSM（g/m²）與英制碼重 oz/yd² 之間換算。係數來自國際碼與常衡盎司的精確定義，並附圓刀樣布計算。
updated: 2026-12-06
affiliate: shopee, shopee_id
sources:
  - NIST Guide to the SI, Appendix B.8：yard (yd) → meter，精確係數 9.144×10⁻¹；ounce (avoirdupois) (oz) → kilogram；ounce (avoirdupois) per square yard (oz/yd²) → kilogram per square meter，3.390575×10⁻² | https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8 | 2026-12-06
  - 美國聯邦公報 24 FR 5348（1959-07-01）：國際碼 1 yd = 0.9144 m（精確），常衡磅 1 lb = 0.45359237 kg（精確） | https://www.ngs.noaa.gov/PUBS_LIB/FedRegister/FRdoc59-5442.pdf | 2026-12-06
  - ASTM D3776/D3776M：Standard Test Methods for Mass Per Unit Area (Weight) of Fabric（量測方法，不是換算係數本身） | https://www.astm.org/d3776_d3776m-20.html | 2026-12-06
  - ISO 3801:1977：Textiles — Woven fabrics — Determination of mass per unit length and mass per unit area | https://www.iso.org/standard/9335.html | 2026-12-06
---
**把 GSM 除以 33.90575，就是 oz/yd²；反過來乘回去。** 這個數字不是口訣，而是 1 常衡盎司除以 1 平方碼的公制面積。美國客人寫 6 oz 的布，和工廠單上的 200 GSM 並不是同一個重量：6 oz/yd² 是 203.4 g/m²。

English: divide GSM by 33.90575 to get ounces per square yard. Bahasa Indonesia: bagi GSM dengan 33.90575 untuk mendapatkan oz/yd².

{{calc:gsm-oz}}

## 公式怎麼來的

1959 年 7 月 1 日起，美國與英聯邦標準實驗室採用同一組定義（刊於 24 FR 5348）：

- 1 yard = 0.9144 metre（精確）
- 1 pound (avoirdupois) = 0.45359237 kilogram（精確）

因此：

- 1 ounce = 1/16 pound = 28.349523125 g（精確）
- 1 square yard = 0.9144 × 0.9144 = 0.83612736 m²（精確）
- 1 oz/yd² = 28.349523125 ÷ 0.83612736 ≈ **33.905747 g/m²**

NIST SP 811 Appendix B.8 把這個量直接列成：1 oz/yd² = 3.390575×10⁻² kg/m²，也就是 33.90575 g/m²（四捨五入到他們表上的位數）。本站計算機用精確比值，顯示時克重到 0.1 g/m²、碼重到 0.01 oz/yd²。

> 不要把 oz/yd²（單位面積重量）和「一碼布有幾盎司」（還要乘門幅）搞混。後者是 liner yard 重量，本頁不做。

## 常見重量對照

用同一條精確係數計算，四捨五入到兩位小數（oz）或一位小數（GSM）：

| GSM (g/m²) | oz/yd² | 常見用途（約略，不是規格） |
| --- | --- | --- |
| 100 | 2.95 | 很輕的上衣、裡布 |
| 120 | 3.54 | 薄 T 恤 |
| 140 | 4.13 | 春夏 T 恤 |
| 160 | 4.72 | 輕薄汗布 |
| 180 | 5.31 | 常見日常 T 恤 |
| 200 | 5.90 | 中厚汗布 |
| 220 | 6.49 | 較厚 T 恤 |
| 240 | 7.08 | 厚 T、輕毛圈 |
| 250 | 7.37 | 厚棉 |
| 280 | 8.26 | 輕衛衣 |
| 300 | 8.85 | 衛衣 |
| 340 | 10.03 | 中厚連帽衫 |
| 400 | 11.80 | 厚刷毛 |

反過來，買手常用的英制重量：

| oz/yd² | GSM (g/m²) |
| --- | --- |
| 4 | 135.6 |
| 5 | 169.5 |
| 6 | 203.4 |
| 7 | 237.3 |
| 8 | 271.2 |
| 10 | 339.1 |
| 12 | 406.9 |
| 14 | 474.7 |

所以「6 oz 布 ≈ 200 GSM」只是口頭近似；規格書上應寫 203.4 g/m²，或直接並記兩個單位。

## 用圓刀樣布自己秤

實驗室量克重的方法見 ASTM D3776 與 ISO 3801（樣布要先調濕、用規定的裁樣器與天平）。現場常用 100 cm² 圓刀時，算法只是單位換算：

- 面積 100 cm² = 0.01 m²
- GSM = 樣布克數 ÷ 0.01 = 樣布克數 × 100

例如樣布重 1.80 g、面積 100 cm²，GSM = 180，也就是 5.31 oz/yd²。上表計算機的下半部可代算；裁樣面積不是 100 cm² 時，請改填實際面積。

## 注意

- GSM 是單位面積的質量，不是厚度、也不是手感。同樣 180 GSM，針織與梭織、棉與化纖可以差很多。
- 坯布、前處理後、成品布的克重會變，報價單上要寫清楚是哪一個階段。
- 實際驗布請依買賣雙方約定的測試方法（例如 ASTM D3776 或 ISO 3801）與允差，不要只用計算機上的標稱值判定。
