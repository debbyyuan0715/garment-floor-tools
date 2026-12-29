#!/usr/bin/env python3
"""Tiny static-site generator (Python 3 stdlib only).

  python3 build.py                 build the site into ./public (placeholders visible)
  python3 build.py --prod          build for publishing (hides empty affiliate placeholders)
  python3 build.py new --category visa --slug my-slug --title "標題"   create a page stub
  python3 build.py next            print the next 'todo' row of content/PLAN.md
  python3 build.py check           validate all pages (sources, fields) without writing

Pages live in content/<category>/<slug>.md  (front matter + Markdown subset).
"""
import html, json, re, shutil, sys, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "public"
SITE = json.loads((ROOT / "site.json").read_text(encoding="utf-8"))
REQUIRED = ["title", "slug", "category", "description", "updated"]


def parse_page(path):
    raw = path.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", raw, re.S)
    if not m:
        raise ValueError(f"{path}: missing front matter")
    meta, sources, in_src = {}, [], False
    for line in m.group(1).splitlines():
        if line.startswith("sources:"):
            in_src = True
            continue
        if in_src and line.strip().startswith("- "):
            parts = [p.strip() for p in line.strip()[2:].split("|")]
            sources.append({"title": parts[0], "url": parts[1] if len(parts) > 1 else "",
                            "read": parts[2] if len(parts) > 2 else ""})
            continue
        in_src = False
        if ":" in line:
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip()
    meta["sources"] = sources
    meta["body"] = m.group(2)
    meta["path"] = path
    return meta


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r'<a href="\2" rel="noopener nofollow">\1</a>', t)

    def internal_link(m):
        path = m.group(2)
        if path == SITE["base_path"] or path.startswith(SITE["base_path"] + "/"):
            dest = path
        else:
            dest = href(path)
        return f'<a href="{html.escape(dest, quote=True)}">{m.group(1)}</a>'

    t = re.sub(r"\[([^\]]+)\]\((/[^)\s]*)\)", internal_link, t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    return t


def md(body):
    out, lines, i = [], body.strip().split("\n"), 0
    while i < len(lines):
        ln = lines[i]
        if not ln.strip():
            i += 1
        elif ln.startswith("{{calc:gsm-oz}}"):
            out.append('<div class="calc" data-calc="gsm-oz"><b data-i18n="gsmTitle">GSM ↔ oz/yd²</b>'
                       '<p class="hint" data-i18n="gsmHint">在任一欄輸入即可換算。係數來自國際碼與常衡盎司的精確定義，約 1 oz/yd² = 33.90575 g/m²。</p>'
                       '<label data-i18n="gsmLabel">GSM（g/m²）</label><input name="gsm" inputmode="decimal" placeholder="例如 180" data-i18n-placeholder="gsmPh">'
                       '<label data-i18n="ozLabel">oz/yd²（碼重）</label><input name="oz" inputmode="decimal" placeholder="例如 5.31" data-i18n-placeholder="ozPh">'
                       '<label data-i18n="massLabel">選填：樣布重量（g）</label><input name="mass" inputmode="decimal" placeholder="例如 1.80" data-i18n-placeholder="massPh">'
                       '<label data-i18n="areaLabel">選填：樣布面積（cm²，圓刀常用 100）</label><input name="area" inputmode="decimal" placeholder="100" value="100">'
                       '<output data-i18n="needPositive">請在任一欄輸入正數</output></div>')
            i += 1
        elif ln.startswith("{{calc:aql}}"):
            out.append('<div class="calc" data-calc="aql"><b data-i18n="aqlTitle">一般檢驗水平 II 抽樣試算（AQL 2.5 / 4.0）</b>'
                       '<p class="hint" data-i18n="aqlHint">正常一次抽樣。小批量若遇上箭頭，樣本數會改用箭頭指向的那一列。</p>'
                       '<label data-i18n="lotLabel">批量（件）</label><input name="lot" inputmode="numeric" placeholder="例如 3200" data-i18n-placeholder="lotPh">'
                       '<output data-i18n="needLot">請輸入批量（2 件以上）</output></div>')
            i += 1
        elif ln.startswith("{{calc:smv}}"):
            out.append('<div class="calc" data-calc="smv"><b>SMV（標準工分）試算</b>'
                       '<label>觀測時間 Observed time</label><input name="obs" inputmode="decimal" placeholder="例如 30">'
                       '<label>單位</label><select name="unit"><option value="s">秒 seconds</option><option value="min">分鐘 minutes</option></select>'
                       '<label>評比 Performance rating（%，100 為標準速度）</label><input name="rating" inputmode="decimal" placeholder="例如 90">'
                       '<label>寬放 Allowance（%）</label><input name="allow" inputmode="decimal" placeholder="例如 15">'
                       '<output>請輸入觀測時間、評比與寬放</output></div>')
            i += 1
        elif ln.startswith("{{calc:efficiency}}"):
            out.append('<div class="calc" data-calc="efficiency"><b>線效率 Line efficiency</b>'
                       '<label>產量 Output（件）</label><input name="output" inputmode="numeric" placeholder="例如 1305">'
                       '<label>款式 SMV（分鐘）</label><input name="smv" inputmode="decimal" placeholder="例如 5.15">'
                       '<label>人數 Operators</label><input name="people" inputmode="numeric" placeholder="例如 20">'
                       '<label>出勤分鐘 Minutes attended</label><input name="minutes" inputmode="numeric" placeholder="例如 480">'
                       '<output>請輸入產量、SMV、人數與出勤分鐘</output></div>')
            i += 1
        elif ln.startswith("{{search-table}}"):
            out.append('<p class="searchbox"><label data-i18n="search">搜尋術語</label>'
                       '<input data-table-filter placeholder="例如 open seam、跳針" data-i18n-placeholder="searchPh"></p>')
            i += 1
        elif ln.startswith("### "):
            out.append(f"<h3>{inline(ln[4:])}</h3>"); i += 1
        elif ln.startswith("## "):
            out.append(f"<h2>{inline(ln[3:])}</h2>"); i += 1
        elif ln.startswith("> "):
            buf = []
            while i < len(lines) and lines[i].startswith("> "):
                buf.append(f"<p>{inline(lines[i][2:])}</p>"); i += 1
            out.append("<blockquote>" + "".join(buf) + "</blockquote>")
        elif ln.startswith("- "):
            buf = []
            while i < len(lines) and lines[i].startswith("- "):
                buf.append(f"<li>{inline(lines[i][2:])}</li>"); i += 1
            out.append("<ul>" + "".join(buf) + "</ul>")
        elif ln.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")]); i += 1
            head, body_rows = rows[0], [r for r in rows[2:]]
            labels = [html.escape(re.sub(r"[*`]", "", c), quote=True) for c in head]
            t = "<div class='tablewrap'><table class='stack'><thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
            for r in body_rows:
                t += "<tr>" + "".join(f'<td data-label="{labels[j] if j < len(labels) else ""}">{inline(c)}</td>' for j, c in enumerate(r)) + "</tr>"
            out.append(t + "</tbody></table></div>")
        else:
            buf = []
            while i < len(lines) and lines[i].strip() and not re.match(r"(#{2,3} |> |- |\||\{\{)", lines[i]):
                buf.append(lines[i]); i += 1
            out.append(f"<p>{inline(' '.join(buf))}</p>")
    return "\n".join(out)


def href(p):
    return SITE["base_path"] + "/" + p.lstrip("/")


def ga_snippet():
    """Standard GA4 gtag.js block, emitted once inside <head>."""
    gid = SITE.get("ga_measurement_id", "")
    if not re.fullmatch(r"G-[A-Z0-9]+", gid or ""):
        raise SystemExit(f"site.json ga_measurement_id must look like G-XXXX, got {gid!r}")
    return (
        f'<script async src="https://www.googletagmanager.com/gtag/js?id={gid}"></script>\n'
        "<script>\n"
        "  window.dataLayer = window.dataLayer || [];\n"
        "  function gtag(){dataLayer.push(arguments);}\n"
        "  gtag('js', new Date());\n"
        f"  gtag('config', '{gid}');\n"
        "</script>\n"
    )


I18N_LANGS = ["en", "id", "ja", "pt-BR"]
ALL_LANGS = ["zh-Hant"] + I18N_LANGS


def lang_options():
    labels = [("zh-Hant", "繁體中文"), ("en", "English"), ("id", "Bahasa Indonesia"), ("ja", "日本語"), ("pt-BR", "Português (Brasil)")]
    return "".join(f'<option value="{code}">{label}</option>' for code, label in labels)


def layout(title, desc, body, canonical_path):
    nav = "".join(
        f'<a href="{href("c/"+k+"/")}" data-i18n="cat_{k}">{html.escape(v["name"])}</a>'
        for k, v in SITE["categories"].items() if k in USED_CATS
    )
    return f"""<!doctype html>
<html lang="{SITE['lang']}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
{ga_snippet()}<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{SITE['site_url']}{href(canonical_path)}">
<link rel="stylesheet" href="{href('assets/style.css')}">
</head><body>
<header class="site"><div class="wrap"><a class="brand" href="{href('')}" data-i18n="siteName">{html.escape(SITE["name"])}</a>
<div class="topbar"><nav class="top">{nav}</nav>
<label class="langpick"><span data-i18n="langLabel">語言</span>
<select id="langSel" data-i18n-aria="langLabel">{lang_options()}</select></label></div></div></header>
<main class="wrap">{body}</main>
<footer class="site"><div class="wrap">
<p data-i18n="footerNote">本站整理公開的單位換算、抽樣作法與業界用語，供現場對照，不是驗貨判定，也不能取代訂單載明的標準原文或買方驗貨手冊。抽樣計畫請以 ISO 2859-1 或 ANSI/ASQ Z1.4 的指定版本為準。本站不含任何工廠內部資料。每頁底部列出資料來源與讀取日期。</p>
<p data-i18n="footerAffil">聯盟連結揭露：若頁面出現合作連結，您透過連結購買時本站可能獲得佣金，不會增加您的費用。</p>
</div></footer>
<script src="{href('assets/i18n.js')}" defer></script>
<script src="{href('assets/calc.js')}" defer></script>
</body></html>"""


def affil_box(keys, prod):
    out = []
    for k in [x.strip() for x in keys.split(",") if x.strip()]:
        a = SITE["affiliates"].get(k)
        if not a:
            continue
        if a["url"]:
            out.append(f'<div class="affil"><b>{html.escape(a["label"])}</b>：<a href="{html.escape(a["url"])}" rel="sponsored noopener" data-i18n="affilGo">前往查看</a>'
                       f'<small data-i18n="affilNote">合作連結：您透過此連結消費，本站可能獲得佣金。</small></div>')
        elif not prod and SITE.get("show_placeholders"):
            out.append(f'<div class="affil placeholder"><b>[AFFILIATE PLACEHOLDER: {k}]</b> {html.escape(a["label"])}'
                       f'<small>{html.escape(a["note"])}（--prod 建置時此框會自動隱藏）</small></div>')
    return "".join(out)


def load_pages():
    pages = []
    for p in sorted((ROOT / "content").glob("*/*.md")):
        pages.append(parse_page(p))
    return pages


def load_translation(slug, lang):
    path = ROOT / "content" / "i18n" / lang / f"{slug}.md"
    if not path.is_file():
        return None
    return parse_page(path)


def page_langs(pg):
    out = {"zh-Hant": pg}
    for lang in I18N_LANGS:
        tr = load_translation(pg["slug"], lang)
        out[lang] = tr if tr else pg
    return out


def validate(pages):
    errs, slugs = [], set()
    for pg in pages:
        for k in REQUIRED:
            if not pg.get(k):
                errs.append(f"{pg['path'].name}: missing '{k}'")
        if pg.get("category") not in SITE["categories"]:
            errs.append(f"{pg['path'].name}: unknown category {pg.get('category')}")
        if not pg["sources"]:
            errs.append(f"{pg['path'].name}: no sources (every page needs at least one)")
        for s in pg["sources"]:
            if not s["url"].startswith("http") or not s["read"]:
                errs.append(f"{pg['path'].name}: source needs 'title | url | read-date': {s['title']}")
        if "TODO" in pg["body"]:
            errs.append(f"{pg['path'].name}: still contains TODO")
        for lang in I18N_LANGS:
            tr = load_translation(pg.get("slug") or "", lang)
            if not tr:
                errs.append(f"{pg['path'].name}: missing translation content/i18n/{lang}/{pg.get('slug')}.md")
            elif not tr.get("title") or not tr.get("description") or "TODO" in tr.get("body", ""):
                errs.append(f"{pg['path'].name}: incomplete translation {lang}")
        if pg.get("slug") in slugs:
            errs.append(f"duplicate slug {pg.get('slug')}")
        slugs.add(pg.get("slug"))
    offline_src = ROOT / "assets" / "offline" / "index.html"
    if not offline_src.is_file():
        errs.append("missing assets/offline/index.html")
    return errs


def build(prod=False):
    global USED_CATS
    pages = load_pages()
    errs = validate(pages)
    if errs:
        print("VALIDATION FAILED:\n  " + "\n  ".join(errs)); sys.exit(1)
    pages.sort(key=lambda p: (p["updated"], p["slug"]), reverse=True)
    USED_CATS = {p["category"] for p in pages}
    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / "assets").mkdir(parents=True)
    for f in (ROOT / "assets").iterdir():
        if f.is_file():
            shutil.copy(f, OUT / "assets" / f.name)

    offline_src = ROOT / "assets" / "offline" / "index.html"
    if not offline_src.is_file():
        raise SystemExit("missing assets/offline/index.html")
    (OUT / "offline").mkdir(parents=True, exist_ok=True)
    shutil.copy(offline_src, OUT / "offline" / "index.html")

    def li(p, lang="zh-Hant"):
        loc = page_langs(p)[lang]
        return f'<li><a href="{href(p["category"]+"/"+p["slug"]+"/")}">{html.escape(loc["title"])}</a><small>{html.escape(loc["description"])}</small></li>'

    def blocks(render):
        parts = []
        for lang in ALL_LANGS:
            hidden = "" if lang == "zh-Hant" else " hidden"
            parts.append(f'<div class="lang-block" data-lang="{lang}"{hidden}>{render(lang)}</div>')
        return "".join(parts)

    for pg in pages:
        related = [x for x in pages if x["category"] == pg["category"] and x["slug"] != pg["slug"]][:5]
        src = "".join(
            f'<li><a href="{html.escape(s["url"])}" rel="noopener nofollow">{html.escape(s["title"])}</a>（<span data-i18n="readOn">讀取：</span>{html.escape(s["read"])}）</li>'
            for s in pg["sources"])
        versions = page_langs(pg)

        def article(lang, pg=pg, related=related, src=src, versions=versions):
            loc = versions[lang]
            rel = (f'<h2 class="sec" data-i18n="related">同類文章</h2><ul class="plain">' + "".join(li(x, lang) for x in related) + "</ul>") if related else ""
            title = html.escape(loc["title"])
            return (f'<div class="crumb"><a href="{href("")}" data-i18n="home">首頁</a> › <a href="{href("c/"+pg["category"]+"/")}" data-i18n="cat_{pg["category"]}">{html.escape(SITE["categories"][pg["category"]]["name"])}</a></div>'
                    f'<article><h1 data-page-title="{html.escape(loc["title"] + "｜" + SITE["name"], quote=True)}">{title}</h1>'
                    f'<div class="meta"><span data-i18n="updated">更新：</span>{html.escape(pg["updated"])}</div>'
                    f'{md(loc["body"])}{affil_box(pg.get("affiliate", ""), prod)}'
                    f'<section class="sources"><h2 data-i18n="sources">資料來源</h2><ol>{src}</ol></section></article>{rel}')

        body = blocks(article)
        d = OUT / pg["category"] / pg["slug"]
        d.mkdir(parents=True, exist_ok=True)
        (d / "index.html").write_text(layout(f'{pg["title"]}｜{SITE["name"]}', pg["description"], body, f'{pg["category"]}/{pg["slug"]}/'), encoding="utf-8")

    for k, v in SITE["categories"].items():
        if k not in USED_CATS:
            continue
        def cat_body(lang, k=k):
            items = "".join(li(p, lang) for p in pages if p["category"] == k)
            return (f'<div class="hero"><h1 data-i18n="cat_{k}" data-page-title="{html.escape(SITE["categories"][k]["name"] + "｜" + SITE["name"], quote=True)}">{html.escape(SITE["categories"][k]["name"])}</h1>'
                    f'<p data-i18n="cat_{k}_desc">{html.escape(SITE["categories"][k]["desc"])}</p></div><ul class="plain">{items}</ul>')
        body = blocks(cat_body)
        d = OUT / "c" / k
        d.mkdir(parents=True, exist_ok=True)
        (d / "index.html").write_text(layout(f'{v["name"]}｜{SITE["name"]}', v["desc"], body, f"c/{k}/"), encoding="utf-8")

    cards = "".join(
        f'<a class="card" href="{href("c/"+k+"/")}"><b data-i18n="cat_{k}">{html.escape(v["name"])}</b><span data-i18n="cat_{k}_desc">{html.escape(v["desc"])}</span></a>'
        for k, v in SITE["categories"].items() if k in USED_CATS)

    def home_body(lang):
        latest = "".join(li(p, lang) for p in pages[:8])
        return (f'<div class="hero"><h1 data-i18n="siteName" data-page-title="{html.escape(SITE["name"], quote=True)}">{html.escape(SITE["name"])}</h1>'
                f'<p data-i18n="tagline">{html.escape(SITE["tagline"])}</p></div>'
                f'<div class="grid">{cards}</div><h2 class="sec" data-i18n="latest">最新文章</h2><ul class="plain">{latest}</ul>'
                f'<aside class="affil"><b data-i18n="excelTitle">AQL 抽檢報表 Excel</b>：'
                f'<a href="https://debbydreams6.gumroad.com/l/ziqdhf" rel="noopener" data-i18n="excelLink">下載 Excel 完整版</a>'
                f'<small><span data-i18n="excelNote">輸入批量與 AQL，自動算樣本數、Ac/Re 並判定 PASS/FAIL。</span> '
                f'<a href="{href("offline/")}" data-i18n="excelOffline">免費離線工具</a>。</small></aside>')

    (OUT / "index.html").write_text(layout(SITE["name"], SITE["tagline"], blocks(home_body), ""), encoding="utf-8")
    (OUT / "404.html").write_text(layout("找不到頁面", "找不到頁面", '<div class="hero"><h1 data-i18n="notFound" data-page-title="找不到頁面">找不到這一頁</h1><p><a href="%s" data-i18n="backHome">回首頁</a></p></div>' % href(""), "404.html"), encoding="utf-8")

    def url_node(path, lastmod):
        loc = html.escape(f'{SITE["site_url"]}{href(path)}', quote=False)
        lm = html.escape(lastmod, quote=False)
        return f"  <url><loc>{loc}</loc><lastmod>{lm}</lastmod></url>\n"

    # Public pages only. 404.html is an error document and stays out of the sitemap.
    entries = [url_node("", max(p["updated"] for p in pages))]
    for k in SITE["categories"]:
        if k not in USED_CATS:
            continue
        cat_pages = [p for p in pages if p["category"] == k]
        entries.append(url_node(f"c/{k}/", max(p["updated"] for p in cat_pages)))
    for p in pages:
        entries.append(url_node(f'{p["category"]}/{p["slug"]}/', p["updated"]))
    entries.append(url_node("offline/", datetime.date.today().isoformat()))
    (OUT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(entries)
        + "</urlset>\n",
        encoding="utf-8")
    sitemap_url = f"{SITE['site_url']}{href('sitemap.xml')}"
    (OUT / "robots.txt").write_text(
        f"User-agent: *\nAllow: /\nSitemap: {sitemap_url}\n",
        encoding="utf-8")
    (OUT / ".nojekyll").write_text("", encoding="utf-8")
    assert_tracking(sitemap_url, len(entries))
    print(f"built {len(pages)} pages -> {OUT}  ({'prod' if prod else 'dev, placeholders visible'})")


def assert_tracking(sitemap_url, url_count):
    """Every generated HTML page gets the GA4 tag once, inside <head>, and nowhere else.

    The standalone offline tool is copied as-is and is excluded from the GA4 check.
    """
    gid = SITE["ga_measurement_id"]
    src = f"https://www.googletagmanager.com/gtag/js?id={gid}"
    cfg = f"gtag('config', '{gid}')"
    html_files = sorted(OUT.rglob("*.html"))
    if not html_files:
        raise SystemExit("no HTML pages were written")
    # The standalone offline tool is a self-contained page with no external scripts.
    standalone = {Path("offline/index.html")}
    for path in html_files:
        rel = path.relative_to(OUT)
        if rel in standalone:
            continue
        text = path.read_text(encoding="utf-8")
        head, _, rest = text.partition("</head>")
        if head.count(src) != 1 or head.count(cfg) != 1 or src in rest or cfg in rest:
            raise SystemExit(f"GA4 tag missing or duplicated in {rel}")
    offline_out = OUT / "offline" / "index.html"
    if not offline_out.is_file():
        raise SystemExit("offline tool was not copied to public/offline/index.html")
    offline_html = offline_out.read_text(encoding="utf-8")
    if "成衣現場工具（離線版）" not in offline_html or "<script" not in offline_html:
        raise SystemExit("offline tool output is missing expected content")
    if "googletagmanager.com" in offline_html:
        raise SystemExit("offline tool must stay free of external tracking scripts")
    robots = (OUT / "robots.txt").read_text(encoding="utf-8")
    if robots != f"User-agent: *\nAllow: /\nSitemap: {sitemap_url}\n":
        raise SystemExit("robots.txt does not allow all crawlers or has the wrong Sitemap URL")
    sm = (OUT / "sitemap.xml").read_text(encoding="utf-8")
    locs = re.findall(r"<loc>(.*?)</loc>", sm)
    lastmods = re.findall(r"<lastmod>(.*?)</lastmod>", sm)
    if len(locs) != url_count or len(lastmods) != url_count:
        raise SystemExit(f"sitemap url/lastmod mismatch: {len(locs)} locs, {len(lastmods)} lastmods, expected {url_count}")
    if any(not u.startswith(SITE["site_url"] + SITE["base_path"] + "/") for u in locs):
        raise SystemExit("sitemap contains a URL outside the site")
    if len(locs) != len(set(locs)):
        raise SystemExit("sitemap contains duplicate URLs")
    if any(not re.fullmatch(r"\d{4}-\d{2}-\d{2}", d) for d in lastmods):
        raise SystemExit("sitemap lastmod values must be YYYY-MM-DD")


def new_page(argv):
    a = dict(zip(argv[::2], argv[1::2]))
    cat, slug, title = a.get("--category"), a.get("--slug"), a.get("--title")
    if not (cat and slug and title) or cat not in SITE["categories"]:
        sys.exit("usage: build.py new --category <%s> --slug <slug> --title <title>" % "|".join(SITE["categories"]))
    p = ROOT / "content" / cat / f"{slug}.md"
    if p.exists():
        sys.exit(f"exists: {p}")
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(f"""---
title: {title}
slug: {slug}
category: {cat}
description: TODO 一句話說明這頁能解決什麼問題（120 字內）
updated: {datetime.date.today().isoformat()}
affiliate:
sources:
  - TODO 來源名稱 | https://example.com | {datetime.date.today().isoformat()}
---
TODO 先給結論（2-3 句），再展開細節。每個數字都要能在來源中找到。

## TODO 小標題
""", encoding="utf-8")
    print(f"created {p}  (replace every TODO; `build.py check` fails while TODO remains)")


def next_row():
    for ln in (ROOT / "content" / "PLAN.md").read_text(encoding="utf-8").splitlines():
        if ln.startswith("|") and "| todo" in ln:
            print(ln); return
    print("no todo rows left")


if __name__ == "__main__":
    USED_CATS = set()
    cmd = sys.argv[1] if len(sys.argv) > 1 else "build"
    if cmd == "new":
        new_page(sys.argv[2:])
    elif cmd == "next":
        next_row()
    elif cmd == "check":
        e = validate(load_pages()); print("OK" if not e else "\n".join(e)); sys.exit(1 if e else 0)
    else:
        build(prod="--prod" in sys.argv)
