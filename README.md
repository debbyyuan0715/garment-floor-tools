# 成衣現場工具 / Garment Floor Tools

給台灣廠長與印尼產線同仁看的三語小站：布料克重換算、AQL 抽樣、車縫與品管用語。靜態網站，Python 3 標準庫即可建置，準備放在 GitHub Pages。

Proposed repo: `garment-floor-tools`
Live URL after Pages is on: https://debbyyuan0715.github.io/garment-floor-tools/

離線現場工具（單一 HTML，資料只存在本機）：https://debbyyuan0715.github.io/garment-floor-tools/offline/

## 為什麼做這個站

英文的 GSM 換算器和 AQL 表已經很多。Google 自動完成裡，`gsm to oz/yd2 converter`、`aql garment inspection` 都很常見；中文有人搜 `克重換算`、`碼重 克重 換算`、`AQL 抽樣表`，印尼文有人搜 `istilah QC garment`、`istilah jahitan dalam garmen`。把繁中、English、Bahasa Indonesia 放在同一頁的現場工具很少，這是本站的切入點。

本站**不使用、也不刊登**任何工廠內部資料。

## 建置

```bash
python3 build.py check      # 檢查每一頁都有來源與必要欄位
python3 build.py            # 產出 public/（會顯示空的聯盟連結占位框）
python3 build.py --prod     # 上線用：隱藏還沒貼連結的占位框
python3 tests/test_calcs.py # 用已知數值核對換算與 AQL 查表
```

每晚要加一頁時：

```bash
python3 build.py next
python3 build.py new --category qc --slug my-slug --title "標題"
# 把所有 TODO 換成有來源的內容，再 check、commit、push
```

`site.json` 已設 `"base_path": "/garment-floor-tools"`、`"site_url": "https://debbyyuan0715.github.io"`。`.github/workflows/pages.yml` 會跑 `build.py check` 與 `build.py --prod`，再發布 `public/`。

離線工具的原始檔在 `assets/offline/index.html`。建置時會原樣複製到 `public/offline/index.html`，因此 `/offline/` 與 `/offline/index.html` 都能開啟。說明頁在 `content/tools/offline-floor-tool.md`。

## 注意

- 抽樣試算依據 ISO 2859-1:1999 / ANSI/ASQ Z1.4-2003 (R2018) 一般檢驗水平 II、正常一次抽樣，且只做 AQL 2.5 與 4.0。合約請以訂單載明的標準版本原文為準。ISO 2859-1:2026 已於 2026-01-22 出版，若訂單寫的是 2026 版，必須核對該版。
- 克重係數來自 1959 年國際碼與常衡磅的精確定義，不是約略口訣。

## 付費 Excel 版 / Paid Excel version

- 三語 AQL 抽檢報表 Excel（中文／English／Bahasa Indonesia）：輸入批量、檢驗水準與 AQL，自動查出樣本字碼、樣本數 n、Ac／Re，填入 Critical／Major／Minor 缺點數後判定 PASS/FAIL。US$9。
  Trilingual AQL inspection report in Excel: enter lot size, inspection level and AQL to get the code letter, sample size n and Ac/Re, then log Critical/Major/Minor defects for an automatic PASS/FAIL verdict. US$9.
  [Gumroad](https://debbydreams6.gumroad.com/l/ziqdhf)
- 免費線上／離線版 / Free online tool: https://debbyyuan0715.github.io/garment-floor-tools/offline/
