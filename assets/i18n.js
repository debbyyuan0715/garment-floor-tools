/* Site language: zh-Hant, en, id, ja, pt-BR. Choice stored in localStorage. */
(function () {
  var LANGS = ['zh-Hant', 'en', 'id', 'ja', 'pt-BR'];
  var KEY = 'gft.lang';
  var UI = {
    'zh-Hant': {
      siteName: '成衣現場工具',
      tagline: '給台灣廠長與印尼產線同仁的現場工具：克重換算、AQL 抽樣、車縫與品管用語。每一頁都附可查證來源與正確公式',
      langLabel: '語言',
      latest: '最新文章',
      related: '同類文章',
      sources: '資料來源',
      readOn: '讀取：',
      updated: '更新：',
      home: '首頁',
      notFound: '找不到這一頁',
      backHome: '回首頁',
      notFoundTitle: '找不到頁面',
      footerNote: '本站整理公開的單位換算、抽樣作法與業界用語，供現場對照，不是驗貨判定，也不能取代訂單載明的標準原文或買方驗貨手冊。抽樣計畫請以 ISO 2859-1 或 ANSI/ASQ Z1.4 的指定版本為準。本站不含任何工廠內部資料。每頁底部列出資料來源與讀取日期。',
      footerAffil: '聯盟連結揭露：若頁面出現合作連結，您透過連結購買時本站可能獲得佣金，不會增加您的費用。',
      excelTitle: 'AQL 抽檢報表 Excel（三語）／Trilingual AQL inspection report',
      excelLink: '下載 Excel 完整版（三語）',
      excelNote: '輸入批量與 AQL，自動算樣本數、Ac/Re 並判定 PASS/FAIL。中文／English／Bahasa Indonesia，US$9。想先試算可直接用',
      excelOffline: '免費離線工具',
      affilGo: '前往查看',
      affilNote: '合作連結：您透過此連結消費，本站可能獲得佣金。',
      search: '搜尋術語',
      searchPh: '例如 open seam、跳針',
      gsmTitle: 'GSM ↔ oz/yd²',
      gsmHint: '在任一欄輸入即可換算。係數來自國際碼與常衡盎司的精確定義，約 1 oz/yd² = 33.90575 g/m²。',
      gsmLabel: 'GSM（g/m²）',
      ozLabel: 'oz/yd²（碼重）',
      massLabel: '選填：樣布重量（g）',
      areaLabel: '選填：樣布面積（cm²，圓刀常用 100）',
      gsmPh: '例如 180',
      ozPh: '例如 5.31',
      massPh: '例如 1.80',
      needPositive: '請在任一欄輸入正數',
      sampleNote: '由樣布 {m} g、面積 {a} cm² 換算（GSM = 克重 ÷ 平方公尺）',
      aqlTitle: '一般檢驗水平 II 抽樣試算（AQL 2.5 / 4.0）',
      aqlHint: '正常一次抽樣。小批量若遇上箭頭，樣本數會改用箭頭指向的那一列。',
      lotLabel: '批量（件）',
      lotPh: '例如 3200',
      needLot: '請輸入批量（2 件以上）',
      aqlLine1: '批量 {lot} 件，一般檢驗水平 II → 字母 {code}（表定樣本 {n} 件）',
      aqlClip: '{label}：抽 {n} 件，Ac {ac} / Re {re}',
      aqlArrow: '，箭頭 {arrow}',
      aqlFull: '（樣本 ≥ 批量，改為全檢）',
      aqlCritical: 'Critical：多數成衣訂單約定 0 允收（同一份樣本，出現 1 個即退），這是合約條件，不是表上的 AQL 0。',
      cat_tools: '計算工具',
      cat_tools_desc: '克重換算與常用現場計算',
      cat_qc: '品質抽樣',
      cat_qc_desc: 'AQL、檢驗水平與允收判定',
      cat_terms: '術語對照',
      cat_terms_desc: '車縫與品管用語對照',
      cat_ie: '工業工程',
      cat_ie_desc: 'SMV、效率、產能與產線平衡',
      cat_fabric: '布料與物料',
      cat_fabric_desc: '驗布、縮水、色差與輔料',
      cat_line: '車縫與產線',
      cat_line_desc: '針車、針號、車縫類型與包裝'
    },
    en: {
      siteName: 'Garment Floor Tools',
      tagline: 'Shop-floor tools for factory managers and line teams: fabric weight conversion, AQL sampling, and sewing / QC terms. Each page lists sources and the formula used.',
      langLabel: 'Language',
      latest: 'Latest pages',
      related: 'More in this section',
      sources: 'Sources',
      readOn: 'Read: ',
      updated: 'Updated: ',
      home: 'Home',
      notFound: 'This page was not found',
      backHome: 'Back to home',
      notFoundTitle: 'Page not found',
      footerNote: 'This site collects public unit conversions, sampling practice, and trade terms for shop-floor reference. It is not an inspection decision and does not replace the standard named on the order or the buyer manual. Use the ISO 2859-1 or ANSI/ASQ Z1.4 edition named in the contract. This site contains no internal factory data. Each page lists sources and the date they were read.',
      footerAffil: 'Affiliate disclosure: if a page shows a partner link, this site may earn a commission when you buy through it. Your price does not increase.',
      excelTitle: 'AQL inspection report Excel',
      excelLink: 'Download the Excel version',
      excelNote: 'Enter lot size and AQL to get sample size, Ac/Re, and PASS/FAIL. Chinese / English / Bahasa Indonesia, US$9. To try the math first, use the',
      excelOffline: 'free offline tool',
      affilGo: 'Open link',
      affilNote: 'Partner link: this site may earn a commission if you buy through it.',
      search: 'Search terms',
      searchPh: 'e.g. open seam, skip stitch',
      gsmTitle: 'GSM ↔ oz/yd²',
      gsmHint: 'Type in any field to convert. The factor comes from the exact international yard and avoirdupois ounce: about 1 oz/yd² = 33.90575 g/m².',
      gsmLabel: 'GSM (g/m²)',
      ozLabel: 'oz/yd²',
      massLabel: 'Optional: sample weight (g)',
      areaLabel: 'Optional: sample area (cm², round cutter often 100)',
      gsmPh: 'e.g. 180',
      ozPh: 'e.g. 5.31',
      massPh: 'e.g. 1.80',
      needPositive: 'Enter a positive number in any field',
      sampleNote: 'From sample {m} g and area {a} cm² (GSM = grams ÷ square metres)',
      aqlTitle: 'General Level II sampling (AQL 2.5 / 4.0)',
      aqlHint: 'Normal single sampling. On a small lot, an arrow moves the sample size to the row the arrow points to.',
      lotLabel: 'Lot size (pcs)',
      lotPh: 'e.g. 3200',
      needLot: 'Enter a lot size of 2 or more',
      aqlLine1: 'Lot {lot} pcs, General Level II → code {code} (table sample {n} pcs)',
      aqlClip: '{label}: inspect {n} pcs, Ac {ac} / Re {re}',
      aqlArrow: ', arrow {arrow}',
      aqlFull: ' (sample ≥ lot, inspect 100%)',
      aqlCritical: 'Critical: most garment orders agree on accept 0 (one critical defect in the same sample fails the lot). That is a contract rule, not AQL 0 on the table.',
      cat_tools: 'Calculators',
      cat_tools_desc: 'Fabric weight and common floor math',
      cat_qc: 'Quality sampling',
      cat_qc_desc: 'AQL, inspection level, and accept / reject',
      cat_terms: 'Term lists',
      cat_terms_desc: 'Sewing and QC terms',
      cat_ie: 'Industrial engineering',
      cat_ie_desc: 'SMV, efficiency, capacity, and line balance',
      cat_fabric: 'Fabric and materials',
      cat_fabric_desc: 'Fabric inspection, shrinkage, shade, and trims',
      cat_line: 'Sewing and lines',
      cat_line_desc: 'Machines, needle size, stitch types, and packing'
    },
    id: {
      siteName: 'Alat Lantai Garmen',
      tagline: 'Alat lantai produksi untuk manajer dan tim lini: konversi berat kain, sampling AQL, serta istilah jahit dan QC. Setiap halaman mencantumkan sumber dan rumus.',
      langLabel: 'Bahasa',
      latest: 'Halaman terbaru',
      related: 'Lainnya di bagian ini',
      sources: 'Sumber',
      readOn: 'Dibaca: ',
      updated: 'Diperbarui: ',
      home: 'Beranda',
      notFound: 'Halaman ini tidak ada',
      backHome: 'Kembali ke beranda',
      notFoundTitle: 'Halaman tidak ditemukan',
      footerNote: 'Situs ini merangkum konversi satuan, cara sampling, dan istilah industri yang bersifat publik, untuk dicek di lantai produksi. Ini bukan keputusan inspeksi dan tidak mengganti teks standar di order atau buku panduan buyer. Rencana sampling mengikuti edisi ISO 2859-1 atau ANSI/ASQ Z1.4 yang disebut di kontrak. Situs ini tidak berisi data internal pabrik. Setiap halaman mencantumkan sumber dan tanggal dibaca.',
      footerAffil: 'Pengungkapan tautan afiliasi: jika halaman menampilkan tautan mitra, situs ini bisa mendapat komisi saat Anda membeli lewat tautan itu. Harga Anda tidak naik.',
      excelTitle: 'Laporan inspeksi AQL Excel',
      excelLink: 'Unduh versi Excel',
      excelNote: 'Isi ukuran lot dan AQL untuk mendapat jumlah sampel, Ac/Re, dan PASS/FAIL. Mandarin / English / Bahasa Indonesia, US$9. Untuk coba hitung dulu, pakai',
      excelOffline: 'alat luring gratis',
      affilGo: 'Buka tautan',
      affilNote: 'Tautan mitra: situs ini bisa mendapat komisi jika Anda membeli lewat tautan ini.',
      search: 'Cari istilah',
      searchPh: 'misalnya open seam, jahitan loncat',
      gsmTitle: 'GSM ↔ oz/yd²',
      gsmHint: 'Ketik di kolom mana saja untuk konversi. Angka berasal dari definisi yard internasional dan ons avoirdupois: sekitar 1 oz/yd² = 33.90575 g/m².',
      gsmLabel: 'GSM (g/m²)',
      ozLabel: 'oz/yd²',
      massLabel: 'Opsional: berat contoh kain (g)',
      areaLabel: 'Opsional: luas contoh (cm², cutter bulat biasanya 100)',
      gsmPh: 'misalnya 180',
      ozPh: 'misalnya 5.31',
      massPh: 'misalnya 1.80',
      needPositive: 'Masukkan angka positif di salah satu kolom',
      sampleNote: 'Dari contoh {m} g dan luas {a} cm² (GSM = gram ÷ meter persegi)',
      aqlTitle: 'Hitung sampling Level Umum II (AQL 2.5 / 4.0)',
      aqlHint: 'Sampling tunggal normal. Pada lot kecil, panah memindah jumlah sampel ke baris yang ditunjuk panah.',
      lotLabel: 'Ukuran lot (pcs)',
      lotPh: 'misalnya 3200',
      needLot: 'Masukkan ukuran lot 2 atau lebih',
      aqlLine1: 'Lot {lot} pcs, Level Umum II → huruf {code} (sampel tabel {n} pcs)',
      aqlClip: '{label}: periksa {n} pcs, Ac {ac} / Re {re}',
      aqlArrow: ', panah {arrow}',
      aqlFull: ' (sampel ≥ lot, periksa 100%)',
      aqlCritical: 'Critical: kebanyakan order garmen sepakat terima 0 (satu cacat kritis di sampel yang sama membuat lot gagal). Itu aturan kontrak, bukan AQL 0 di tabel.',
      cat_tools: 'Alat hitung',
      cat_tools_desc: 'Konversi berat kain dan hitungan lantai',
      cat_qc: 'Sampling mutu',
      cat_qc_desc: 'AQL, level inspeksi, serta terima / tolak',
      cat_terms: 'Daftar istilah',
      cat_terms_desc: 'Istilah jahit dan QC',
      cat_ie: 'Teknik industri',
      cat_ie_desc: 'SMV, efisiensi, kapasitas, dan keseimbangan lini',
      cat_fabric: 'Kain dan bahan',
      cat_fabric_desc: 'Cek kain, susut, beda warna, dan aksesoris',
      cat_line: 'Jahit dan lini',
      cat_line_desc: 'Mesin, nomor jarum, jenis jahitan, dan packing'
    },
    ja: {
      siteName: '縫製現場ツール',
      tagline: '工場長とライン向けの現場ツール：目付換算、AQL抜取、縫製と品質の用語。各ページに出典と計算式を載せています。',
      langLabel: '言語',
      latest: '新しいページ',
      related: '同じ分類のページ',
      sources: '出典',
      readOn: '閲覧日：',
      updated: '更新：',
      home: 'ホーム',
      notFound: 'このページは見つかりません',
      backHome: 'ホームへ戻る',
      notFoundTitle: 'ページが見つかりません',
      footerNote: 'このサイトは公開されている単位換算、抜取のやり方、業界用語を現場確認用にまとめています。検品判定ではなく、注文に書かれた規格原文やバイヤー手册の代わりにもなりません。抜取計画は契約で指定された ISO 2859-1 または ANSI/ASQ Z1.4 の版に従ってください。工場の内部データは含みません。各ページの末尾に出典と閲覧日を載せています。',
      footerAffil: 'アフィリエイト表示：ページに提携リンクがある場合、そのリンクから購入されると当サイトが手数料を受け取ることがあります。購入価格は上がりません。',
      excelTitle: 'AQL検査レポート Excel',
      excelLink: 'Excel版をダウンロード',
      excelNote: 'ロット数とAQLを入れると、サンプル数、Ac/Re、PASS/FAILを出します。中国語／English／Bahasa Indonesia、US$9。先に試算するなら',
      excelOffline: '無料オフラインツール',
      affilGo: 'リンクを開く',
      affilNote: '提携リンク：このリンクから購入されると、当サイトが手数料を受け取ることがあります。',
      search: '用語を検索',
      searchPh: '例：open seam、とび',
      gsmTitle: 'GSM ↔ oz/yd²',
      gsmHint: 'どれかの欄に入れると換算します。係数は国際ヤードと常衡オンスの定義から求め、約 1 oz/yd² = 33.90575 g/m² です。',
      gsmLabel: 'GSM（g/m²）',
      ozLabel: 'oz/yd²',
      massLabel: '任意：試料の重さ（g）',
      areaLabel: '任意：試料の面積（cm²、丸刃はよく 100）',
      gsmPh: '例：180',
      ozPh: '例：5.31',
      massPh: '例：1.80',
      needPositive: 'どれかの欄に正の数を入れてください',
      sampleNote: '試料 {m} g、面積 {a} cm² から換算（GSM = グラム ÷ 平方メートル）',
      aqlTitle: 'なみ検査水準 II の抜取計算（AQL 2.5 / 4.0）',
      aqlHint: 'ナミの1回抜取です。小さいロットで矢印に当たると、サンプル数は矢印の先の行に変わります。',
      lotLabel: 'ロット数（枚）',
      lotPh: '例：3200',
      needLot: 'ロット数を2以上で入れてください',
      aqlLine1: 'ロット {lot} 枚、なみ検査水準 II → 記号 {code}（表のサンプル {n} 枚）',
      aqlClip: '{label}：{n} 枚を検査、Ac {ac} / Re {re}',
      aqlArrow: '、矢印 {arrow}',
      aqlFull: '（サンプル ≥ ロットのため全数検査）',
      aqlCritical: 'Critical：多くの縫製注文は合格数 0 と決めます（同じサンプルに1つでもあれば不合格）。これは契約条件で、表の AQL 0 ではありません。',
      cat_tools: '計算ツール',
      cat_tools_desc: '目付換算と現場の計算',
      cat_qc: '品質の抜取',
      cat_qc_desc: 'AQL、検査水準、合格／不合格',
      cat_terms: '用語対照',
      cat_terms_desc: '縫製と品質の用語',
      cat_ie: 'IE',
      cat_ie_desc: 'SMV、効率、能力、ラインバランス',
      cat_fabric: '生地と資材',
      cat_fabric_desc: '検反、収縮、色差、副資材',
      cat_line: '縫製とライン',
      cat_line_desc: 'ミシン、針番手、縫い方、梱包'
    },
    'pt-BR': {
      siteName: 'Ferramentas de Chão de Fábrica',
      tagline: 'Ferramentas de chão de fábrica para gestores e equipes de linha: conversão de gramatura, amostragem AQL e termos de costura e qualidade. Cada página lista fontes e a fórmula usada.',
      langLabel: 'Idioma',
      latest: 'Páginas recentes',
      related: 'Mais nesta seção',
      sources: 'Fontes',
      readOn: 'Lido em: ',
      updated: 'Atualizado: ',
      home: 'Início',
      notFound: 'Esta página não foi encontrada',
      backHome: 'Voltar ao início',
      notFoundTitle: 'Página não encontrada',
      footerNote: 'Este site reúne conversões de unidade, prática de amostragem e termos do setor, de fontes públicas, para consulta no chão de fábrica. Não é uma decisão de inspeção e não substitui o texto da norma citada no pedido nem o manual do comprador. O plano de amostragem segue a edição da ISO 2859-1 ou da ANSI/ASQ Z1.4 indicada no contrato. Este site não contém dados internos de fábrica. Cada página lista as fontes e a data de leitura.',
      footerAffil: 'Aviso de afiliado: se a página mostrar um link de parceiro, este site pode receber comissão quando você compra por ele. O seu preço não aumenta.',
      excelTitle: 'Relatório de inspeção AQL em Excel',
      excelLink: 'Baixar a versão Excel',
      excelNote: 'Informe o tamanho do lote e o AQL para obter o tamanho da amostra, Ac/Re e PASS/FAIL. Chinês / English / Bahasa Indonesia, US$9. Para testar o cálculo, use a',
      excelOffline: 'ferramenta offline gratuita',
      affilGo: 'Abrir link',
      affilNote: 'Link de parceiro: este site pode receber comissão se você comprar por este link.',
      search: 'Buscar termos',
      searchPh: 'ex.: open seam, ponto falhado',
      gsmTitle: 'GSM ↔ oz/yd²',
      gsmHint: 'Digite em qualquer campo para converter. O fator vem da jarda internacional e da onça avoirdupois: cerca de 1 oz/yd² = 33.90575 g/m².',
      gsmLabel: 'GSM (g/m²)',
      ozLabel: 'oz/yd²',
      massLabel: 'Opcional: peso da amostra (g)',
      areaLabel: 'Opcional: área da amostra (cm², cortador redondo costuma ser 100)',
      gsmPh: 'ex.: 180',
      ozPh: 'ex.: 5.31',
      massPh: 'ex.: 1.80',
      needPositive: 'Digite um número positivo em qualquer campo',
      sampleNote: 'A partir da amostra de {m} g e área de {a} cm² (GSM = gramas ÷ metros quadrados)',
      aqlTitle: 'Cálculo de amostragem Nível Geral II (AQL 2.5 / 4.0)',
      aqlHint: 'Amostragem simples normal. Em lote pequeno, uma seta muda o tamanho da amostra para a linha apontada.',
      lotLabel: 'Tamanho do lote (pçs)',
      lotPh: 'ex.: 3200',
      needLot: 'Informe um lote de 2 ou mais',
      aqlLine1: 'Lote de {lot} pçs, Nível Geral II → letra {code} (amostra da tabela {n} pçs)',
      aqlClip: '{label}: inspecionar {n} pçs, Ac {ac} / Re {re}',
      aqlArrow: ', seta {arrow}',
      aqlFull: ' (amostra ≥ lote, inspecionar 100%)',
      aqlCritical: 'Critical: a maioria dos pedidos de confecção combina aceitar 0 (um defeito crítico na mesma amostra reprova o lote). Isso é regra de contrato, não AQL 0 da tabela.',
      cat_tools: 'Calculadoras',
      cat_tools_desc: 'Gramatura e contas comuns do chão de fábrica',
      cat_qc: 'Amostragem de qualidade',
      cat_qc_desc: 'AQL, nível de inspeção e aceitar / rejeitar',
      cat_terms: 'Listas de termos',
      cat_terms_desc: 'Termos de costura e qualidade',
      cat_ie: 'Engenharia industrial',
      cat_ie_desc: 'SMV, eficiência, capacidade e balanceamento de linha',
      cat_fabric: 'Tecido e materiais',
      cat_fabric_desc: 'Inspeção de tecido, encolhimento, tonalidade e aviamentos',
      cat_line: 'Costura e linhas',
      cat_line_desc: 'Máquinas, número de agulha, tipos de costura e embalagem'
    }
  };

  function detect() {
    try {
      var saved = localStorage.getItem(KEY);
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    var list = [];
    try { list = navigator.languages && navigator.languages.length ? Array.prototype.slice.call(navigator.languages) : []; } catch (e) {}
    if (!list.length) list = [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i] || '').toLowerCase();
      if (l.indexOf('zh') === 0) return 'zh-Hant';
      if (l.indexOf('id') === 0 || l === 'in' || l.indexOf('in-') === 0) return 'id';
      if (l.indexOf('ja') === 0) return 'ja';
      if (l.indexOf('pt') === 0) return 'pt-BR';
      if (l.indexOf('en') === 0) return 'en';
    }
    return 'zh-Hant';
  }

  var lang = detect();

  function t(key, vars) {
    var pack = UI[lang] || UI['zh-Hant'];
    var s = pack[key] || UI['zh-Hant'][key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = String(s).split('{' + k + '}').join(vars[k]); });
    return s;
  }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('.lang-block').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang') !== lang;
    });
    var block = document.querySelector('.lang-block[data-lang="' + lang + '"]');
    var heading = block && block.querySelector('h1');
    if (heading) document.title = heading.textContent;
    var sel = document.getElementById('langSel');
    if (sel) sel.value = lang;
    document.dispatchEvent(new CustomEvent('gft:lang', { detail: { lang: lang } }));
  }

  function setLang(next) {
    if (LANGS.indexOf(next) < 0) return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
  }

  window.GFTI18N = { langs: LANGS, t: t, get lang() { return lang; }, setLang: setLang, apply: apply };

  function boot() {
    var sel = document.getElementById('langSel');
    if (sel) sel.addEventListener('change', function () { setLang(sel.value); });
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
