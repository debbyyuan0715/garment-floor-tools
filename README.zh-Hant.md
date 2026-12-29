# 成衣現場工具

**給成衣工廠現場用的離線工具。** 支援繁體中文、English、Bahasa Indonesia、日本語、Português (Brasil)。預設跟隨瀏覽器語言，選擇會記在這台裝置。

- 網站：https://debbyyuan0715.github.io/garment-floor-tools/
- 單一檔案離線工具：https://debbyyuan0715.github.io/garment-floor-tools/offline/
- 授權：[MIT](./LICENSE)

其他語言：[English](./README.md) · [Bahasa Indonesia](./README.id.md) · [日本語](./README.ja.md) · [Português (Brasil)](./README.pt-BR.md)

## 為什麼做這個

中小型成衣廠的現場網路常常不穩。幹部、品管與線上都還在用印出來的表、計算機和通訊軟體，而且主管和產線同仁不一定講同一種語言。

這個專案用兩樣東西取代容易壞的試算表：

- 用 `python3 build.py` 建置的靜態說明站（不必 pip install）。
- 單一 HTML 檔 `assets/offline/index.html`。打開之後沒有網路也能用，紀錄只留在瀏覽器的 `localStorage`。

不載入外部字型。離線檔不會發出網路請求。已上線的說明站保留原本的分析標籤；離線工具沒有。

## 離線工具

1. **車縫產線平衡**：班別工時、日產目標、SAM、人數。顯示節拍、瓶頸、產能、平衡率與山積圖。
2. **小時產量看板**：每小時產出、不良、達成率、效率，並可匯出 CSV。
3. **AQL 成品抽檢**：ANSI/ASQ Z1.4 / ISO 2859-1 正常一次抽樣、瑕疵計數、PASS/FAIL、可列印報告。
4. **布捲與輔料盤點**：捲號、缸號、碼或公尺、儲位、QR 標籤，可掃碼或貼上。
5. **備份與術語**：JSON 備份／還原，以及五語術語表。

## 建置與檢查

```bash
python3 build.py check
python3 build.py --prod
python3 tests/test_calcs.py
```

離線檔會原樣複製到 `public/offline/index.html`。

## 標準

抽樣表依據 ANSI/ASQ Z1.4-2003 (R2018) 與 ISO 2859-1 正常一次抽樣。請以訂單寫明的版本為準。ISO 2859-1:2026 已於 2026-01-22 出版。

布料克重使用 1959 年國際碼與常衡磅的精確定義。

本專案不含工廠內部資料、客戶名稱或內部費率。
