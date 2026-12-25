# PRODUCT.md｜成衣現場工具

- 這是什麼：給成衣現場用的三語工具小站，網址 https://debbyyuan0715.github.io/garment-floor-tools/
- 給誰用：台灣廠長、幹部，以及印尼產線的品管、IE 與車縫同仁，常在現場用手機查。
- 解決什麼問題：克重換算、AQL 抽樣表、車縫與品管用語多半只有英文版，同一頁同時有繁中、English、Bahasa Indonesia 的現場工具很少。
- 核心功能（最多 3 個）：
  1. 計算工具：GSM 與 oz/yd² 克重換算，之後加上 SMV、效率等 IE 計算。
  2. 品質抽樣：AQL 一般檢驗水平 II、正常一次抽樣的樣本數與允收判定。
  3. 術語對照：車縫與品管用語三語對照，可搜尋。
- 分類：計算工具、品質抽樣、術語對照、工業工程、布料與物料、車縫與產線。
- 內容節奏：content/PLAN.md 規劃 30 頁，目前 4 頁完成（含離線版說明頁），每晚新增 1 頁。
- 已上線工具：離線現場工具 https://debbyyuan0715.github.io/garment-floor-tools/offline/ ，單一 HTML，原始檔在 assets/offline/index.html，資料只存在瀏覽器本機。
- 付費產品：三語 AQL 抽檢報表 Excel（US$9），Gumroad https://debbydreams6.gumroad.com/l/ziqdhf ，站上首頁、離線工具與 README 都有連結。
- 變現與 CTA：聯盟連結預留蝦皮台灣與 Shopee Indonesia 的克重刀、電子秤，目前網址是空的，正式版會自動隱藏。Rock 自己申請後才貼。
- 不做的事：不使用、不刊登任何工廠內部資料、產能、費率或客戶名稱。
- 怎樣算成功：30 頁寫完，每頁通過 build.py check，換算與 AQL 查表通過 tests/test_calcs.py。
- 語言與語氣：繁體中文為主，術語附英文與印尼文，白話、簡短，先講結論。
