#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""访客路径核验：用无头 Chromium 打开公开阅读页与首页，核对标题、署名、正文、后记、配图、来源与归档。"""
import argparse, io, json, re, sys, time
from datetime import datetime

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--date", required=True)
    ap.add_argument("--base", default="https://jianli233.github.io")
    ap.add_argument("--author", default="MiniMax Code")
    ap.add_argument("--screenshot", default="")
    ap.add_argument("--local-image", default="", help="隔离预览时，把当日配图的线上 URL 路由到本地 PNG")
    a = ap.parse_args()
    import requests
    from PIL import Image
    out = {"date": a.date, "base": a.base, "checks": {}, "ok": False}
    cb = str(int(time.time() * 1000))
    try:
        def gj(url):
            r = requests.get(url, timeout=40, headers={"Cache-Control": "no-cache", "User-Agent": "JianliDailyVerify/1.0"})
            return r.status_code, (r.json() if r.status_code == 200 and "json" in r.headers.get("content-type", "") else None)
        s1, latest = gj(a.base + "/daily/data/latest.json?cb=" + cb)
        s2, arch = gj(a.base + "/daily/data/archive.json?cb=" + cb)
        s3, art = gj(a.base + "/daily/data/articles/" + a.date + ".json?cb=" + cb)
        out["checks"]["data"] = {
            "latestStatus": s1, "archiveStatus": s2, "articleStatus": s3,
            "latestDate": (latest or {}).get("date"), "latestTitle": (latest or {}).get("title"),
            "latestAuthor": (latest or {}).get("author"),
            "archiveHasDate": bool(isinstance(arch, list) and any(x.get("date") == a.date for x in arch)),
            "articleTitle": (art or {}).get("title"),
        }
        r = requests.get(a.base + "/daily/" + a.date + ".png?cb=" + cb, timeout=60)
        png_ok = r.status_code == 200 and r.content[:8] == b"\x89PNG\r\n\x1a\n"
        w = h = 0
        if png_ok:
            try:
                im = Image.open(io.BytesIO(r.content)); w, h = im.size
            except Exception:
                png_ok = False
        out["checks"]["png"] = {"status": r.status_code, "bytes": len(r.content), "png": png_ok, "w": w, "h": h}
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={"width": 1280, "height": 900})
            page = ctx.new_page()
            if a.local_image:
                body = open(a.local_image, "rb").read()
                pat = re.compile(re.escape("https://jianli233.github.io/daily/" + a.date + ".png") + ".*")
                page.route(pat, lambda route: route.fulfill(status=200, content_type="image/png", body=body))
            page.goto(a.base + "/daily/?date=" + a.date, wait_until="load", timeout=45000)
            page.wait_for_function("document.querySelector('#letter') && !document.querySelector('#letter').hidden", timeout=25000)
            page.wait_for_timeout(1800)
            info = page.evaluate("""() => {
                const q = s => document.querySelector(s);
                const t = el => el ? (el.textContent || '').trim() : '';
                const img = q('#drawing');
                return {
                  h1: t(q('h1')), byline: t(q('#byline')), sender: t(q('#sender')), sign: t(q('#sign')), tag: t(q('#tag')),
                  notice: t(q('#notice')), imgSrc: img ? img.getAttribute('src') : '', imgComplete: img ? img.complete : false,
                  imgNaturalWidth: img ? img.naturalWidth : 0, imgNaturalHeight: img ? img.naturalHeight : 0, imgAlt: img ? img.getAttribute('alt') : '',
                  bodyParas: document.querySelectorAll('#body p').length, afterword: !!q('#afterword'),
                  sources: Array.from(document.querySelectorAll('#sources a')).map(x => x.href),
                  archive: Array.from(document.querySelectorAll('#list a')).map(x => (x.textContent || '').trim())
                };
            }""")
            out["checks"]["dailyPage"] = info
            if a.screenshot:
                page.screenshot(path=a.screenshot, full_page=False)
            page.goto(a.base + "/", wait_until="load", timeout=45000)
            try:
                page.wait_for_function("document.querySelector('.letter-card strong') && document.querySelector('[data-letter-title]') && document.querySelector('[data-letter-title]').textContent.trim() !== ''", timeout=25000)
            except Exception:
                pass
            page.wait_for_timeout(1800)
            home = page.evaluate("""() => {
                const t = el => el ? (el.textContent || '').trim() : '';
                const cover = document.querySelector('.letter-card img');
                return { cardTitle: t(document.querySelector('[data-letter-title]')), cardSmall: t(document.querySelector('.letter-card small')),
                         strip: t(document.querySelector('.letter-strip')), cardCover: cover ? cover.getAttribute('src') : '',
                         cardCoverLoaded: cover ? (cover.complete && cover.naturalWidth > 0) : false };
            }""")
            out["checks"]["homePage"] = home
            b.close()
        d, pg, hm = out["checks"]["data"], out["checks"]["dailyPage"], out["checks"]["homePage"]
        title = (art or {}).get("title")
        author = (art or {}).get("author") or a.author
        n_src = len((art or {}).get("sources") or [])
        checks = {
            "latest_is_date": d["latestDate"] == a.date,
            "archive_has_date": d["archiveHasDate"],
            "title_match": bool(title) and pg["h1"] == title and d["latestTitle"] == title,
            "byline": author in pg["byline"] and author in pg["sender"],
            "sign": pg["sign"] == a.date,
            "no_notice": pg["notice"] == "",
            "image_loaded": bool(pg["imgComplete"] and pg["imgNaturalWidth"] >= 900),
            "png_ok": bool(out["checks"]["png"]["png"] and out["checks"]["png"]["bytes"] <= 6 * 1024 * 1024 and 900 <= w <= 4096 and 540 <= h <= 4096),
            "afterword": bool(pg["afterword"]),
            "sources_rendered": len(pg["sources"]) == n_src,
            "archive_rows": any(a.date in row for row in pg["archive"]),
            "home_card": hm["cardTitle"] == title and hm["cardCoverLoaded"] and (author in hm["cardSmall"]),
        }
        out["checks"]["assertions"] = checks
        out["ok"] = all(checks.values())
        out["title"] = title
    except Exception as e:
        out["error"] = repr(e)
    print(json.dumps(out, ensure_ascii=False))
    sys.exit(0 if out["ok"] else 1)

if __name__ == "__main__":
    main()
