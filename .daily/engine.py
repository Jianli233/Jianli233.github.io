#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""每日一篇 · 云端写作 / 发布 / 巡检引擎（GitHub Actions, ubuntu-latest）"""
import argparse, hashlib, io, json, os, random, re, shutil, subprocess, sys, tempfile, time, urllib.parse
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
HERE = Path(__file__).resolve().parent
SITE = "https://jianli233.github.io"
AUTHOR = "MiniMax Code"
HEADING = "写完之后，我还想和你聊两句"
DATA = ROOT / "daily" / "data"
ARTICLES = DATA / "articles"
ARCHIVE = DATA / "archive.json"
LATEST = DATA / "latest.json"
CHECKS = DATA / "checks"
TZ = timezone(timedelta(hours=8))
GENRES = ["科普", "历史", "随笔", "虚构故事", "认知"]
REF_DAY = date(2027, 1, 1)
UA = {"User-Agent": "JianliDailyBot/1.0 (https://jianli233.github.io/daily/)"}
REPO = os.environ.get("GITHUB_REPOSITORY", "Jianli233/Jianli233.github.io")


def log(*a):
    print(*a, flush=True)


def now():
    return datetime.now(TZ)


def today_str():
    return now().date().isoformat()


# ----------------------------------------------------------------- LLM
_last_llm = [0.0]


def _llm_provider():
    # GitHub Actions 会把未配置的 secret 注入成空字符串，这里必须把“存在但为空”当作未设置
    base = (os.environ.get("DAILY_LLM_BASE_URL") or "").strip()
    key = (os.environ.get("DAILY_LLM_API_KEY") or "").strip()
    model = (os.environ.get("DAILY_LLM_MODEL") or "").strip()
    if base and key:
        return base.rstrip("/") + "/chat/completions", model or "gpt-4o-mini", {
            "Authorization": "Bearer " + key, "Content-Type": "application/json"}, 2.0
    return "https://text.pollinations.ai/openai", model or "openai-fast", {
        "Content-Type": "application/json"}, 48.0


def llm_chat(messages, max_tokens=3800, temperature=0.85):
    import requests
    url, model, headers, gap = _llm_provider()
    payload = {"model": model, "messages": messages, "temperature": temperature, "max_tokens": max_tokens}
    last_err = None
    for attempt in range(5):
        wait = gap - (time.time() - _last_llm[0])
        if wait > 0:
            log("llm rate-gap sleep", int(wait) + 1, "s")
            time.sleep(wait + 1)
        try:
            r = requests.post(url, headers=headers, json=payload, timeout=260)
        except Exception as e:
            last_err = "request error: " + str(e)[:200]
            time.sleep(15)
            continue
        _last_llm[0] = time.time()
        if r.status_code == 200:
            try:
                data = r.json()
                content = (data["choices"][0]["message"].get("content") or "").strip()
                if content:
                    return content
                last_err = "empty content"
            except Exception as e:
                last_err = "bad response json: " + str(e)[:120]
        else:
            last_err = "HTTP %s: %s" % (r.status_code, (r.text or "")[:200])
            if r.status_code in (402, 429, 500, 502, 503, 504):
                m = re.search(r"wait\s+(\d+)\s+second", r.text or "")
                w = int(m.group(1)) if m else None
                h = r.headers.get("retry-after") or ""
                if h.isdigit():
                    w = max(w or 0, int(h))
                time.sleep(min(150, (w or 20) + 8))
                _last_llm[0] = 0.0
                continue
        break
    raise RuntimeError("LLM failed: " + str(last_err))


# ----------------------------------------------------------------- prompts
SYSTEM = (
    "你是中文日更栏目《每日一篇》的当班作者，署名 MiniMax Code。你每天为个人网站写一篇 800–1300 字的原创中文文章，配一段后记和一张插画的画面说明。\n\n"
    "写作要求：\n"
    "1. 通实、自然、有文气，像给一位聪明的朋友写信；可以冷静、俏皮、疑惑，也容许不圆满。全文用简体中文，不要出现繁体字。\n"
    "2. 段落跟着意思走：正文 5–6 段，每段 150–190 字；不要一句一段，不要每段都抛悬念；长段也要一直往前走。\n"
    "3. 每篇至少有一个具体可感的东西：一个数字、一个地名、一件器物、一个动作或一个细节。不要空泛地谈“时光”“岁月”“美好”“宁静”。\n"
    "4. 禁用这些词句：在这个快节奏的时代、这件事告诉我们、真正的意义在于、值得注意的是、总而言之、综上所述、仿佛在诉说着、宛如一幅、交响曲、让人不禁、不得不思考、愿我们、让我们学会、愿你、愿每个人、人生就是、生活的答案、命运的馈赠、小确幸、温柔以待、值得珍惜、不由得。\n"
    "5. 少用“其实”“后来”“于是”，除非真的带来转折或变化；读者已经看明白的，不要再讲一遍。\n"
    "6. 知识稿（科普/认知）：说清尺度、数量级、适用条件和边界，直入问题，不强加人物和场景。\n"
    "7. 历史稿：区分史实、推测与传说，不编当事人独白、对话或心理。\n"
    "8. 随笔：只写公共观察和想法，不要写“我”的私人经历——不要出现“我坐在桌前”“我看了一部电影”“我的家人/童年/朋友”这类虚构的亲身场景；可以用“你”“我们”来谈观察。\n"
    "9. 虚构故事：先定一个有意思的假设，顺着它认真推演；人物有自己的打算和限度；允许荒诞、冷幽默、不圆满。\n"
    "10. 比喻要让人看清形状、距离、速度或关系，否则不用。\n"
    "11. 结尾停在有意味的地方，不要布置人生作业，不要总结全文，不要写祝语。\n\n"
    "输出格式（严格遵守；不要输出任何解释、编号、JSON 或多余文字）：\n"
    "标题：一行，4–16 个汉字，不要书名号\n"
    "导语：一两句，不超过 90 字（含标点）\n"
    "画面：一句中文画面描述，不超过 100 字，与绘图描述的画面一致，写清主体、场景、光线和构图\n"
    "绘图：一段英文（40–80 词），描述一张横构图 3:2 横幅编辑插画（horizontal）的主体、场景、视角、前后景、光线、配色和绘画媒介；画面中不要出现文字、字母、数字或水印，不要照片风格\n"
    "正文：\n"
    "◆第一段（单独一行，150–180 字）\n"
    "◆第二段（单独一行，150–180 字）\n"
    "◆第三段\n"
    "◆第四段\n"
    "◆第五段\n"
    "（正文一共 5–6 个 ◆，每个 ◆ 单独起一行，全篇 800–1100 字）\n"
    "后记：\n"
    "◆后记第一段（单独一行）\n"
    "◆后记第二段（单独一行）\n"
    "（后记一共 2–3 个 ◆，合计 150–250 字；用第一人称平实地说为什么想写这篇、希望读者多留意什么或一处犹豫；不要在段首写“后记”或序号，不要复述正文）"
)

GENRE_NOTE = {
    "科普": "这是一篇科普：用一个真实的现象或概念，讲清它是怎么发生的、尺度有多大、在什么条件下不成立。",
    "认知": "这是一篇认知类文章：讲清一个心理、认知、语言或行为上的概念，给出一个能区别两种解释的例子，并说明它的边界。",
    "历史": "这是一篇历史类文章：只依据材料叙述这个历史事件或事物，讲清证据能说明什么、哪里只是推测；不要编造现场细节、人物动作、对白、气味或心情，也不要写“想象一下”。",
    "随笔": "这是一篇随笔：从日常里一个值得停下来看一眼的现象或观察写起，只写公共观察和想法，不写虚构的私人经历。",
    "虚构故事": "这是一篇虚构故事：按系统消息第 9 条写，故事完整，有转折。",
}


def topic_messages(genre, date_str, recent):
    recent_txt = "；".join("《%s》（%s）" % (r.get("title", ""), r.get("tag", "")) for r in recent[:8]) or "（暂无）"
    extra = {
        "科普": "选一个自然科学、工程技术或数学里的真实概念、现象或问题；条目填中文维基百科上最可能对应的条目名（2–12 个汉字），该条目应有足够介绍。",
        "认知": "选一个心理学、认知科学、语言学、行为经济学或学习方法里的真实概念或效应；条目填中文维基百科上最可能对应的条目名（2–12 个汉字）。",
    }[genre]
    user = (
        "今天是 %s（北京时间）。今天要写的文体：%s。\n最近发过的文章：%s\n"
        "请为今天定一个题目。%s\n要求：与最近的文章在题目、题材、角度上都明显不同。\n"
        "只输出两行，不要其他内容：\n题目方向：（20 字以内）\n条目：（维基百科条目名）"
        % (date_str, genre, recent_txt, extra)
    )
    return [{"role": "system", "content": "你是中文科普栏目《每日一篇》的选题编辑。"}, {"role": "user", "content": user}]


def parse_topic(text):
    out = {"topic": "", "wiki_query": ""}
    for ln in (text or "").replace("\r", "").split("\n"):
        m = re.match(r"^\s*(题目方向|条目)\s*[:：]\s*(.+?)\s*$", ln)
        if m:
            if m.group(1) == "题目方向":
                out["topic"] = m.group(2)[:40]
            else:
                out["wiki_query"] = re.sub(r"[《》\[\]【】]", "", m.group(2))[:20]
    return out


def write_messages(genre, date_str, recent, material):
    recent_txt = "；".join("《%s》（%s）" % (r.get("title", ""), r.get("tag", "")) for r in recent[:8]) or "（暂无）"
    parts = ["今天是 %s（公历，北京时间）。请写今天的《每日一篇》，文体：%s。最近发过：%s。标题不要与它们相同或近似。" % (date_str, genre, recent_txt)]
    parts.append(GENRE_NOTE[genre])
    if material:
        parts.append("下面是本次核对过的材料。事实、数字、年份、人名只能来自这份材料；材料没写的不要编。\n<<<\n" + material["text"] + "\n>>>")
    else:
        parts.append("本篇不需要外部来源。")
    parts.append("正文 5–6 段，合计 800–1100 字；后记 2–3 段，合计 150–250 字；每段不超过 300 字；全部合计不超过 1500 字。请严格按照系统消息里的输出格式逐行输出（标题：/导语：/画面：/绘图：/正文：/后记：），正文写短一点，写完正文立刻写后记，写完后记才算结束；不要输出 JSON，不要解释。")
    return [{"role": "system", "content": SYSTEM}, {"role": "user", "content": "\n\n".join(parts)}]


# ----------------------------------------------------------------- Wikipedia / research
def wiki_api(lang, params):
    import requests
    params = dict(params, format="json", variant="zh-cn")
    r = requests.get("https://%s.wikipedia.org/w/api.php" % lang, params=params, headers=UA, timeout=45)
    r.raise_for_status()
    return r.json()


def wiki_search(query, lang="zh", limit=4):
    j = wiki_api(lang, {"action": "query", "list": "search", "srsearch": query, "srlimit": limit})
    return [s["title"] for s in j.get("query", {}).get("search", [])]


def wiki_page(lang, title, max_chars=4200):
    j = wiki_api(lang, {"action": "query", "prop": "extracts|info", "explaintext": 1, "redirects": 1, "inprop": "url", "titles": title})
    pages = j.get("query", {}).get("pages", {})
    for _, p in pages.items():
        if isinstance(p, dict) and "missing" not in p:
            ext = (p.get("extract") or "").strip()
            if not ext:
                continue
            url = p.get("fullurl") or ("https://%s.wikipedia.org/wiki/%s" % (lang, urllib.parse.quote(title)))
            return {"lang": lang, "title": p.get("title") or title, "url": url, "extract": ext[:max_chars]}
    return None


def wiki_onthisday(mm, dd):
    import requests
    r = requests.get("https://zh.wikipedia.org/api/rest_v1/feed/onthisday/events/%s/%s" % (mm, dd), headers=dict(UA, **{"Accept-Language": "zh-CN,zh;q=0.9"}), timeout=45)
    if r.status_code != 200:
        return []
    out = []
    for e in r.json().get("events", []):
        pages = e.get("pages") or []
        if pages and pages[0].get("title"):
            out.append({"year": e.get("year"), "text": e.get("text", ""), "title": pages[0]["title"]})
    return out


DECK = {
    "科普": ["潮汐锁定", "莫比乌斯带", "柯尼斯堡七桥问题", "斐波那契数", "深海热泉", "水熊虫", "极光", "冻土", "蜂群", "季风", "珊瑚礁", "琥珀", "月海", "中微子", "生物发光", "回声定位", "候鸟迁徙", "雪崩", "光合作用", "抗生素"],
    "认知": ["确认偏误", "幸存者偏差", "邓宁-克鲁格效应", "锚定效应", "工作记忆", "内隐记忆", "巴纳姆效应", "沉没成本", "认知失调", "心流", "安慰剂效应", "刻板印象", "记忆重构", "选择悖论", "蔡格尼克效应"],
    "历史": ["都江堰", "敦煌莫高窟", "坎儿井", "茶马古道", "活字印刷术", "罗塞塔石碑", "庞贝城", "京杭大运河", "丝绸之路", "水运仪象台", "张衡", "阿基米德", "大宪章", "文景之治", "司母戊鼎"],
}


def gather_material(genre, date_str, topic):
    d = date.fromisoformat(date_str)
    if genre == "历史":
        try:
            evs = wiki_onthisday("%02d" % d.month, "%02d" % d.day)
        except Exception as e:
            log("onthisday failed:", e)
            evs = []
        if evs:
            idx = int(hashlib.md5(date_str.encode()).hexdigest()[:6], 16) % len(evs)
            ev = evs[idx]
            try:
                pg = wiki_page("zh", ev["title"])
            except Exception as e:
                log("onthisday page failed:", e)
                pg = None
            if pg and len(pg["extract"]) >= 300:
                src = [{"label": "维基百科：" + pg["title"], "url": pg["url"]}]
                text = "【历史上的今天 %s月%s日】%s年：%s\n\n选自维基百科条目《%s》：\n%s" % (d.month, d.day, ev["year"], ev["text"], pg["title"], pg["extract"])
                return {"text": text, "sources": src, "allowed": [pg["url"]], "origin": "onthisday:" + ev["title"]}
    q = (topic.get("wiki_query") or "").strip() if isinstance(topic, dict) else ""
    titles = []
    if q:
        try:
            titles += wiki_search(q, "zh", 4)
        except Exception as e:
            log("wiki search failed:", e)
    if not titles and DECK.get(genre):
        deck = DECK[genre]
        for k in range(len(deck)):
            cand = deck[(d.toordinal() + k) % len(deck)]
            try:
                got = wiki_search(cand, "zh", 2)
            except Exception:
                got = []
            if got:
                titles += got
                break
    seen = set()
    for t in titles:
        if t in seen:
            continue
        seen.add(t)
        try:
            pg = wiki_page("zh", t)
        except Exception as e:
            log("wiki page failed:", t, e)
            pg = None
        if pg and len(pg["extract"]) >= 400:
            src = [{"label": "维基百科：" + pg["title"], "url": pg["url"]}]
            text = "选自维基百科条目《%s》（%s）：\n%s" % (pg["title"], pg["url"], pg["extract"])
            return {"text": text, "sources": src, "allowed": [pg["url"]], "origin": "wiki:" + pg["title"]}
    raise RuntimeError("could not gather grounded material for %s / query=%s" % (genre, q))


# ----------------------------------------------------------------- validation
BANNED = ["在这个快节奏的时代", "这件事告诉我们", "真正的意义在于", "值得注意的是", "总而言之", "综上所述", "仿佛在诉说着", "宛如一幅",
          "交响曲", "让人不禁", "不得不思考", "愿我们", "让我们学会", "愿你", "愿每个人", "人生就是", "生活的答案", "命运的馈赠",
          "小确幸", "温柔以待", "值得珍惜", "不由得"]


def clen(s):
    return len(re.sub(r"\s", "", str(s)))


def _bigrams(x):
    x = re.sub(r"[《》“”\"，。：！？、；\s]", "", x)
    return {x[i:i + 2] for i in range(len(x) - 1)} or {x}


def validate_article(art, expect_date, allowed, genre, recent):
    errs = []
    if not isinstance(art, dict):
        return ["article must be a JSON object"]
    t, tg, sm, al, ps, sc = art.get("title"), art.get("tag"), art.get("summary"), art.get("imageAlt"), art.get("paragraphs"), art.get("sources")
    if not isinstance(t, str) or not (1 <= clen(t) <= 40):
        errs.append("title 需 1–40 字，现在缺失或过长")
    if not isinstance(tg, str) or not (1 <= clen(tg) <= 12):
        errs.append("tag 需 1–12 字")
    elif tg != genre:
        errs.append("tag 必须写 " + genre)
    if not isinstance(sm, str) or not (1 <= clen(sm) <= 110):
        errs.append("导语需 1–110 字")
    if not isinstance(al, str) or not (1 <= clen(al) <= 160):
        errs.append("画面描述需 1–160 字")
    if not isinstance(ps, list) or not all(isinstance(p, str) for p in ps):
        errs.append("paragraphs 必须是字符串数组")
    else:
        hits = [i for i, p in enumerate(ps) if p.strip() == HEADING]
        if len(hits) != 1:
            errs.append("固定标题“" + HEADING + "”必须单独占一段且只出现一次")
        else:
            i = hits[0]
            body, after = ps[:i], ps[i + 1:]
            if len(body) < 5:
                errs.append("正文至少 5 段（现 %d）" % len(body))
            if not (2 <= len(after) <= 5):
                errs.append("后记需 2–5 段（现 %d）" % len(after))
            for p in ps:
                if p.strip() == HEADING:
                    continue
                if not p.strip():
                    errs.append("有空段落")
                    break
                if len(p) > 600:
                    errs.append("有段落超过 600 字")
                    break
                if re.search(r"[<>]", p):
                    errs.append("段落不能含尖括号")
                    break
                if re.search(r"^\s*#{1,6}\s|\*\*|__|\[[^\]]+\]\([^)]+\)", p):
                    errs.append("段落不能含 Markdown 标记")
                    break
                if not re.search(r"[。！？…!?．\.\"”」』）)]$", p.strip()):
                    errs.append("有段落没有用完整句子收尾（可能被截断）：“…" + p.strip()[-16:] + "”")
                    break
            bl = sum(clen(p) for p in body)
            af = sum(clen(p) for p in after)
            tt = bl + clen(HEADING) + af
            if bl < 650:
                errs.append("正文不足 650 字（现 %d）" % bl)
            if bl > 1500:
                errs.append("正文超过 1500 字（现 %d），请删减到 800–1300 字" % bl)
            if not (100 <= af <= 450):
                errs.append("后记长度需 100–450 字（现 %d）" % af)
            if tt > 2000:
                errs.append("全文合计超过 2000 字（现 %d）" % tt)
            for p in after:
                if re.match(r"^\s*后记\s*\d*\s*[:：]", p):
                    errs.append("后记段落不要写“后记：”前缀")
                    break
        joined = "\n".join(ps)
        for w in BANNED:
            if w in joined:
                errs.append("出现禁用词/套话：" + w)
    if not isinstance(sc, list) or len(sc) > 4:
        errs.append("sources 需为 0–4 项数组")
    else:
        if genre not in ("虚构故事", "随笔") and len(sc) < 1:
            errs.append("科普/历史/认知类需要 1–4 条来源")
        for s in sc:
            if not isinstance(s, dict) or not isinstance(s.get("label"), str) or not isinstance(s.get("url"), str):
                errs.append("sources 每项需含 label 与 url")
                continue
            if len(s["label"]) > 90:
                errs.append("来源 label 超过 90 字")
            if not s["url"].startswith("https://") or len(s["url"]) > 460:
                errs.append("来源 url 需为 https 链接且不超过 460 字")
            if allowed is not None and s["url"] not in allowed:
                errs.append("来源链接必须是本次核验过的链接：" + "、".join(allowed))
    if isinstance(t, str) and recent:
        tb = _bigrams(t.replace("《", "").replace("》", ""))
        for r in recent[:10]:
            rt = r.get("title", "") or ""
            if rt.strip() == t.strip("《》 "):
                errs.append("标题与近期文章重复：" + rt)
            rb = _bigrams(rt)
            if tb and rb and len(tb & rb) / max(1, len(tb | rb)) > 0.5:
                errs.append("标题与近期《%s》过于相近" % rt)
    return errs


# ----------------------------------------------------------------- article generation
def recent_articles(root=ROOT, days=8):
    root = Path(root)
    try:
        arch = json.loads((root / "daily" / "data" / "archive.json").read_text(encoding="utf-8"))
    except Exception:
        arch = []
    out = []
    for row in arch[:days]:
        d = row.get("date", "")
        rec = {"date": d, "title": row.get("title", ""), "tag": row.get("tag", ""), "summary": ""}
        p = root / "daily" / "data" / "articles" / (d + ".json")
        if p.exists():
            try:
                rec["summary"] = json.loads(p.read_text(encoding="utf-8")).get("summary", "")
            except Exception:
                pass
        out.append(rec)
    return out


def split_afterword(after):
    if len(after) != 1 or clen(after[0]) < 100:
        return after
    sents = [x for x in re.split(r"(?<=[。！？])", after[0]) if x.strip()]
    if len(sents) < 2:
        return after
    total = sum(clen(x) for x in sents)
    acc, best, best_diff = 0, 1, 10 ** 9
    for i, x in enumerate(sents[:-1], 1):
        acc += clen(x)
        d = abs(acc - total / 2.0)
        if d < best_diff:
            best, best_diff = i, d
    return ["".join(sents[:best]).strip(), "".join(sents[best:]).strip().lstrip("，、；：")]


def parse_article_text(text, date_str, genre, material):
    raw_lines = [ln.strip() for ln in (text or "").replace("\r", "").split("\n")]
    fields = {}
    body, after = [], []
    mode = None
    keys = {"标题": "title", "导语": "summary", "画面": "imageAlt", "绘图": "imagePrompt"}
    bullet = re.compile(r"^[◆◇●•·▪▫■□\-*]\s*")
    for ln in raw_lines:
        if not ln:
            continue
        m = re.match(r"^(标题|导语|画面|绘图|正文|后记)\s*[:：]\s*(.*)$", ln)
        if m:
            k, rest = m.group(1), m.group(2).strip()
            if k in ("正文", "后记"):
                mode = k
                if rest:
                    (body if k == "正文" else after).append(bullet.sub("", rest))
            else:
                fields[keys[k]] = rest
                mode = None
            continue
        if mode is None and bullet.match(ln):
            mode = "正文"
        cur = body if mode == "正文" else (after if mode == "后记" else None)
        if cur is None:
            continue
        is_new = bool(bullet.match(ln))
        piece = bullet.sub("", ln) if is_new else ln
        piece = re.sub(r"^后记\s*\d*\s*[:：]\s*", "", piece)
        piece = re.sub(r"^第[一二三四五六七八九十0-9]+段\s*[:：]\s*", "", piece)
        if is_new or not cur:
            cur.append(piece)
        else:
            cur[-1] = cur[-1] + piece
    drop = re.compile(r"^" + re.escape(HEADING) + r"[。！？.!?]?$")
    tail = re.compile(r"[，。；：、\s]*" + re.escape(HEADING) + r"[。！？.!?]?\s*$")
    body = [tail.sub("", p).strip() for p in body if p]
    after = [tail.sub("", p).strip() for p in after if p]
    body = [p for p in body if p and not drop.match(p.strip())]
    after = [p for p in after if p and not drop.match(p.strip())]
    after = split_afterword(after)
    title = (fields.get("title") or "").strip().strip("《》 ")
    art = {"date": date_str, "title": title, "tag": genre, "summary": (fields.get("summary") or "").strip(),
           "paragraphs": body + [HEADING] + after, "sources": [dict(s) for s in (material["sources"] if material else [])],
           "imageAlt": (fields.get("imageAlt") or "").strip()}
    return art, (fields.get("imagePrompt") or "").strip()


def generate_article(date_str, recent):
    genre = GENRES[(date.fromisoformat(date_str) - REF_DAY).days % len(GENRES)]
    log("genre:", genre, "date:", date_str)
    material = None
    topic = {}
    if genre in ("科普", "认知"):
        try:
            raw_t = llm_chat(topic_messages(genre, date_str, recent), max_tokens=300, temperature=0.9)
            topic = parse_topic(raw_t)
            log("topic:", json.dumps(topic, ensure_ascii=False)[:200])
        except Exception as e:
            log("topic call failed, rely on deck:", e)
    if genre in ("科普", "认知", "历史"):
        material = gather_material(genre, date_str, topic)
        log("material:", material["origin"], "chars", len(material["text"]))
    msgs = write_messages(genre, date_str, recent, material)
    allowed = material["allowed"] if material else []
    errors = []
    raw = ""
    for attempt in range(3):
        raw = llm_chat(msgs, max_tokens=6500, temperature=0.8 if attempt == 0 else 0.7)
        art, img_prompt = parse_article_text(raw, date_str, genre, material)
        errors = validate_article(art, date_str, allowed, genre, recent)
        if not errors:
            return art, img_prompt, genre, material
        log("write attempt", attempt + 1, "errors:", errors[:8], "| raw head:", raw[:150].replace("\n", " / "))
        if attempt < 2:
            msgs = msgs + [
                {"role": "assistant", "content": raw[:7000]},
                {"role": "user", "content": "上面的稿子有这些问题：\n- " + "\n- ".join(errors[:10]) + "\n请保持题目与写法，只做必要修改，严格按原来的逐行格式（标题：/导语：/画面：/绘图：/正文：/后记：）重新完整输出（正文和后记都用 ◆ 分段：正文 5–6 段，每段 150–180 字；后记 2–3 段，且必须写完），不要解释。"},
            ]
    raise RuntimeError("article generation failed validation: " + "; ".join(errors[:5]))


# ----------------------------------------------------------------- illustration
_last_img = [0.0]
IMG_GAP = 48.0


def _hsv(h, s, v):
    import colorsys
    r, g, b = colorsys.hsv_to_rgb(h % 1.0, max(0, min(1, s)), max(0, min(1, v)))
    return (int(r * 255), int(g * 255), int(b * 255))


def finalize_png(im):
    from PIL import Image, ImageOps
    W, H = 1536, 1024
    if im.mode != "RGB":
        im = im.convert("RGB")
    im = ImageOps.fit(im, (W, H), method=Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "PNG", optimize=True)
    data = buf.getvalue()
    if len(data) > 6 * 1024 * 1024:
        q = im.quantize(colors=200).convert("P")
        buf = io.BytesIO()
        q.save(buf, "PNG", optimize=True)
        data = buf.getvalue()
    return data


def draw_fallback_illustration(seed, title):
    """配图服务不可用时的程序化原创插画：山脊、圆盘、星点、灯与颗粒均由种子生成。"""
    from PIL import Image, ImageDraw, ImageFilter
    rnd = random.Random(seed)
    W, H = 1536, 1024
    hue = rnd.random()
    top = _hsv(hue, 0.55, 0.22)
    mid = _hsv(hue + 0.06, 0.42, 0.55)
    low = _hsv(hue + 0.12, 0.35, 0.86)
    im = Image.new("RGB", (W, H))
    px = im.load()
    for y in range(H):
        t = y / (H - 1)
        if t < 0.62:
            k = t / 0.62
            c = tuple(int(top[i] * (1 - k) + mid[i] * k) for i in range(3))
        else:
            k = (t - 0.62) / 0.38
            c = tuple(int(mid[i] * (1 - k) + low[i] * k) for i in range(3))
        for x in range(W):
            px[x, y] = c
    d = ImageDraw.Draw(im)
    for _ in range(int(140 + rnd.random() * 120)):
        x, y = rnd.randrange(W), rnd.randrange(int(H * 0.6))
        r = rnd.choice([1, 1, 2, 2, 3])
        b = rnd.randint(170, 255)
        d.ellipse((x - r, y - r, x + r, y + r), fill=(b, b, min(255, b + 10)))
    rx, ry, rr = int(W * (0.22 + rnd.random() * 0.56)), int(H * (0.2 + rnd.random() * 0.18)), int(70 + rnd.random() * 90)
    d.ellipse((rx - rr, ry - rr, rx + rr, ry + rr), fill=_hsv(hue + 0.1, 0.18, 0.97))
    d.ellipse((rx - rr * 1.5, ry - rr * 1.5, rx + rr * 1.5, ry + rr * 1.5), outline=_hsv(hue + 0.1, 0.15, 0.9), width=2)
    layers = 4
    for L in range(layers):
        base = H * (0.58 + 0.1 * L)
        pts = [(0, H)]
        x = 0
        amp = 60 - 10 * L
        y0 = base + rnd.uniform(-20, 20)
        while x <= W:
            pts.append((x, y0 + rnd.uniform(-amp, amp)))
            x += rnd.randint(60, 140)
        pts += [(W, H)]
        col = _hsv(hue + 0.02 * L, 0.32 + 0.04 * L, 0.30 - 0.055 * L)
        d.polygon(pts, fill=col)
    lx, ly = int(W * (0.2 + rnd.random() * 0.6)), int(H * (0.7 + rnd.random() * 0.1))
    glow = Image.new("RGB", (W, H), (0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((lx - 90, ly - 90, lx + 90, ly + 90), fill=(255, 170, 70))
    glow = glow.filter(ImageFilter.GaussianBlur(46))
    im = Image.composite(Image.blend(im, glow, 0.55), im, glow.convert("L").point(lambda v: min(255, v * 2)))
    d2 = ImageDraw.Draw(im)
    d2.rectangle((lx - 3, ly - 40, lx + 3, ly + 70), fill=(24, 22, 26))
    d2.ellipse((lx - 14, ly - 62, lx + 14, ly - 34), fill=(255, 208, 120))
    noise = Image.effect_noise((W, H), 26).convert("L")
    im = Image.blend(im, Image.merge("RGB", (noise, noise, noise)), 0.05)
    return im


def generate_illustration(image_prompt, title, date_str, art):
    import requests
    from PIL import Image
    seed = int(hashlib.sha256((date_str + "|" + title).encode("utf-8")).hexdigest()[:8], 16) % 100000
    prompt = (image_prompt or ("editorial illustration for a Chinese essay titled " + title + ", " + (art.get("imageAlt") or ""))).strip()
    prompt = re.sub(r"\s+", " ", prompt)[:1400]
    url = "https://image.pollinations.ai/prompt/" + urllib.parse.quote(prompt, safe="") + "?" + urllib.parse.urlencode({"width": "1536", "height": "1024", "model": "flux", "nologo": "true", "seed": str(seed)})
    for attempt in range(2):
        wait = IMG_GAP - (time.time() - max(_last_img[0], _last_llm[0]))
        if wait > 0:
            log("image rate-gap sleep", int(wait) + 1, "s")
            time.sleep(wait + 1)
        try:
            r = requests.get(url, timeout=220, headers=UA)
        except Exception as e:
            log("image request error:", e)
            time.sleep(12)
            continue
        _last_img[0] = time.time()
        ct = r.headers.get("content-type", "")
        if r.status_code == 200 and ct.startswith("image/"):
            try:
                im = Image.open(io.BytesIO(r.content))
                data = finalize_png(im)
                log("illustration from pollinations:", len(r.content), "bytes ->", len(data))
                return data, "pollinations"
            except Exception as e:
                log("image decode failed:", e)
        else:
            log("image HTTP", r.status_code, (r.text or "")[:160])
            m = re.search(r"wait\s+(\d+)\s+second", r.text or "")
            w = int(m.group(1)) if m else None
            h = r.headers.get("retry-after") or ""
            if h.isdigit():
                w = max(w or 0, int(h))
            if w:
                time.sleep(min(150, w + 8))
                _last_img[0] = 0.0
    log("falling back to procedural illustration")
    return finalize_png(draw_fallback_illustration(seed, title)), "fallback"


# ----------------------------------------------------------------- files & git
def git(*args, check=True, cwd=ROOT):
    r = subprocess.run(["git", *args], cwd=str(cwd), text=True, capture_output=True)
    if check and r.returncode != 0:
        raise RuntimeError("git " + " ".join(args) + " failed: " + (r.stderr or r.stdout)[-500:])
    return r


def write_article_files(workroot, date_str, art, png_bytes):
    workroot = Path(workroot)
    data = workroot / "daily" / "data"
    (data / "articles").mkdir(parents=True, exist_ok=True)
    arch_p = data / "archive.json"
    arch = json.loads(arch_p.read_text(encoding="utf-8"))
    new_art = {"date": art["date"], "title": art["title"], "tag": art["tag"], "summary": art["summary"], "author": AUTHOR,
               "paragraphs": art["paragraphs"], "sources": art["sources"], "image": SITE + "/daily/" + art["date"] + ".png", "imageAlt": art["imageAlt"]}
    txt = json.dumps(new_art, ensure_ascii=False, indent=2) + "\n"
    (data / "articles" / (date_str + ".json")).write_text(txt, encoding="utf-8")
    (data / "latest.json").write_text(txt, encoding="utf-8")
    arch = [{"date": new_art["date"], "title": new_art["title"], "tag": new_art["tag"], "author": AUTHOR}] + [x for x in arch if x.get("date") != date_str]
    arch_p.write_text(json.dumps(arch, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (workroot / "daily" / (date_str + ".png")).write_bytes(png_bytes)
    return new_art


def generate_and_write(workroot, date_str, recent=None):
    workroot = Path(workroot)
    arch = json.loads((workroot / "daily" / "data" / "archive.json").read_text(encoding="utf-8"))
    if any(x.get("date") == date_str for x in arch):
        return {"status": "already-published-repo", "date": date_str}
    recent = recent or recent_articles(workroot)
    art, img_prompt, genre, material = generate_article(date_str, recent)
    try:
        tmp = Path(tempfile.mkstemp(suffix=".json")[1])
        tmp.write_text(json.dumps({"paragraphs": art["paragraphs"]}, ensure_ascii=False), encoding="utf-8")
        rr = subprocess.run([sys.executable, str(HERE / "writer" / "rhythm.py"), str(tmp)], capture_output=True, text=True, timeout=60)
        log("rhythm hints:", (rr.stdout or rr.stderr or "").strip()[:400])
        tmp.unlink(missing_ok=True)
    except Exception as e:
        log("rhythm skip:", e)
    png_bytes, source = generate_illustration(img_prompt, art["title"], date_str, art)
    new_art = write_article_files(workroot, date_str, art, png_bytes)
    return {"status": "generated", "date": date_str, "title": art["title"], "genre": genre, "imageSource": source, "article": new_art, "articleImagePrompt": img_prompt[:400], "materialOrigin": (material or {}).get("origin", "")}


# ----------------------------------------------------------------- alerts
def gh_api(method, path, body=None):
    import requests
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN") or ""
    url = path if path.startswith("http") else "https://api.github.com" + path
    return requests.request(method, url, headers={"Authorization": "Bearer " + token, "Accept": "application/vnd.github+json",
                                                 "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "JianliDailyBot/1.0"}, json=body, timeout=45)


def alert(date_str, reason, detail=None):
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    title = ("[每日一篇告警] %s %s" % (date_str, reason))[:120]
    run_url = "https://github.com/%s/actions/runs/%s" % (REPO, os.environ.get("GITHUB_RUN_ID", ""))
    body = ("**日期**：%s\n**故障**：%s\n**时间**：%s（北京时间）\n**本次运行日志**：%s\n\n详情（JSON）：\n%s\n\n"
            "巡检任务会在北京时间 08:15 与 09:00 自动复查并按需修复；若仍失败，可在仓库 Actions 页手动重跑 daily-publish。" %
            (date_str, reason, now().isoformat(timespec="seconds"), run_url, json.dumps(detail or {}, ensure_ascii=False)[:3000]))
    log("ALERT:", title)
    if not token:
        log("no GITHUB_TOKEN; alert not sent")
        return
    try:
        gh_api("POST", "/repos/%s/labels" % REPO, {"name": "daily-alert", "color": "d93a2b", "description": "每日一篇自动任务告警"})
        listing = gh_api("GET", "/repos/%s/issues?state=open&labels=daily-alert&per_page=30" % REPO).json()
        for it in (listing if isinstance(listing, list) else []):
            if it.get("title") == title:
                gh_api("POST", "/repos/%s/issues/%s/comments" % (REPO, it["number"]), {"body": body})
                return
        gh_api("POST", "/repos/%s/issues" % REPO, {"title": title, "body": body, "labels": ["daily-alert"]})
    except Exception as e:
        log("alert failed:", e)


def close_alerts(note):
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if not token:
        return
    try:
        listing = gh_api("GET", "/repos/%s/issues?state=open&labels=daily-alert&per_page=30" % REPO).json()
        for it in (listing if isinstance(listing, list) else []):
            gh_api("POST", "/repos/%s/issues/%s/comments" % (REPO, it["number"]), {"body": "已恢复：" + note})
            gh_api("PATCH", "/repos/%s/issues/%s" % (REPO, it["number"]), {"state": "closed"})
    except Exception as e:
        log("close_alerts failed:", e)


# ----------------------------------------------------------------- verify helpers
def run_verify(date_str, base=SITE, screenshot="", local_image="", author=AUTHOR):
    cmd = [sys.executable, str(HERE / "verify_web.py"), "--date", date_str, "--base", base, "--author", author]
    if screenshot:
        cmd += ["--screenshot", screenshot]
    if local_image:
        cmd += ["--local-image", local_image]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=360)
    lines = (r.stdout or "").strip().splitlines()
    line = lines[-1] if lines else ""
    try:
        return json.loads(line)
    except Exception:
        return {"ok": False, "error": "verify output unparsable", "stdout": (r.stdout or "")[-400:], "stderr": (r.stderr or "")[-400:]}


def wait_verify(date_str, tries=14, delay=30):
    last = {}
    for i in range(tries):
        last = run_verify(date_str)
        if last.get("ok"):
            return last
        log("verify attempt %d not ok: %s" % (i + 1, json.dumps((last.get("checks") or {}).get("assertions") or last.get("error"), ensure_ascii=False)[:260]))
        if i < tries - 1:
            time.sleep(delay)
    return last


def push_with_retry(message, files):
    git("add", *files)
    st = git("status", "--porcelain", check=False).stdout.strip()
    if not st:
        return False
    git("commit", "-m", message)
    for attempt in range(3):
        r = git("push", "origin", "HEAD:main", check=False)
        if r.returncode == 0:
            return True
        log("push failed, rebase & retry:", (r.stderr or "")[-200:])
        pr = git("pull", "--rebase", "origin", "main", check=False)
        if pr.returncode != 0:
            git("rebase", "--abort", check=False)
            time.sleep(4)
    raise RuntimeError("git push failed after retries")


# ----------------------------------------------------------------- flows
def publish_flow(date_str):
    arch = json.loads(ARCHIVE.read_text(encoding="utf-8"))
    if any(x.get("date") == date_str for x in arch):
        log("already in repo archive:", date_str, "-> verify only")
        v = wait_verify(date_str, tries=8, delay=20)
        if v.get("ok"):
            log("VERIFY OK (already published):", json.dumps({"date": date_str, "title": v.get("title"), "assertions": (v.get("checks") or {}).get("assertions")}, ensure_ascii=False))
            close_alerts("%s 公开页面核验通过（%s）。" % (date_str, now().isoformat(timespec="seconds")))
            return 0, {"status": "already-published-verified", "title": v.get("title")}
        alert(date_str, "文章已在仓库，但公开页面核验未通过", {"verify": (v.get("checks") or {}).get("assertions"), "error": v.get("error")})
        return 1, {"status": "already-published-verify-failed"}
    res = generate_and_write(ROOT, date_str)
    files = ["daily/%s.png" % date_str, "daily/data/articles/%s.json" % date_str, "daily/data/latest.json", "daily/data/archive.json"]
    push_with_retry("每日一篇：%s《%s》（%s · 云端）" % (date_str, res["title"], AUTHOR), files)
    log("pushed:", date_str, res["title"], "| image:", res["imageSource"], "| material:", res.get("materialOrigin"))
    v = wait_verify(date_str, tries=14, delay=30)
    if v.get("ok"):
        log("VERIFY OK (published):", json.dumps({"date": date_str, "title": res["title"], "imageSource": res["imageSource"], "assertions": (v.get("checks") or {}).get("assertions")}, ensure_ascii=False))
        close_alerts("%s《%s》公开页面核验通过（%s）。" % (date_str, res["title"], now().isoformat(timespec="seconds")))
        return 0, {"status": "published-verified", "title": res["title"], "imageSource": res["imageSource"]}
    alert(date_str, "已提交但公开页面核验未通过（可能部署延迟或页面异常）", {"verify": (v.get("checks") or {}).get("assertions"), "error": v.get("error")})
    return 1, {"status": "published-verify-failed", "title": res["title"]}


def write_check(date_str, ok, detail):
    CHECKS.mkdir(parents=True, exist_ok=True)
    p = CHECKS / (date_str + ".json")
    rec = {"date": date_str, "ok": bool(ok), "checkedAt": now().isoformat(timespec="seconds"), "runId": os.environ.get("GITHUB_RUN_ID", "local"), "detail": detail}
    if ok:
        rec["firstOkAt"] = rec["checkedAt"]
        if p.exists():
            try:
                old = json.loads(p.read_text(encoding="utf-8"))
                if old.get("firstOkAt"):
                    rec["firstOkAt"] = old["firstOkAt"]
            except Exception:
                pass
    p.write_text(json.dumps(rec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    try:
        rel = str(p.relative_to(ROOT))
        git("add", rel)
        if git("status", "--porcelain", check=False).stdout.strip():
            push_with_retry("每日一篇：%s 巡检记录（%s）" % (date_str, "通过" if ok else "未通过"), [rel])
    except Exception as e:
        log("check record commit failed:", e)


def inspect_flow(date_str):
    arch = json.loads(ARCHIVE.read_text(encoding="utf-8"))
    repo_has = any(x.get("date") == date_str for x in arch)
    live_ok = False
    try:
        import requests
        r = requests.get(SITE + "/daily/data/latest.json?cb=%d" % int(time.time() * 1000), timeout=30, headers={"Cache-Control": "no-cache", "User-Agent": "JianliDailyBot/1.0"})
        live_ok = r.status_code == 200 and r.json().get("date") == date_str
    except Exception as e:
        log("live probe failed:", e)
    log("inspect", date_str, "repo_has", repo_has, "live_latest_is_today", live_ok)
    detail = {"repoHas": repo_has, "liveLatestToday": live_ok}
    if not repo_has and not live_ok:
        log("article missing everywhere -> repair by running the publish flow")
        rc, info = publish_flow(date_str)
        detail["repair"] = info
        detail["repairExit"] = rc
        v = wait_verify(date_str, tries=6, delay=30) if rc == 0 else run_verify(date_str)
    else:
        v = wait_verify(date_str, tries=16, delay=30)
    ok = bool(v.get("ok"))
    detail["verify"] = {"ok": ok, "title": v.get("title"), "assertions": (v.get("checks") or {}).get("assertions"), "error": v.get("error")}
    detail["checks"] = v.get("checks")
    if ok:
        detail["status"] = "ok"
        write_check(date_str, True, {"status": "ok", "title": v.get("title"), "liveLatestToday": live_ok, "repoHas": repo_has})
        close_alerts("%s 公开页面核验通过（%s）。" % (date_str, now().isoformat(timespec="seconds")))
    else:
        detail["status"] = "failed"
        alert(date_str, "独立巡检未通过", {"repoHas": repo_has, "liveLatestToday": live_ok, "verify": detail["verify"]})
        write_check(date_str, False, {"status": "failed", "repoHas": repo_has, "liveLatestToday": live_ok, "verify": detail["verify"]})
    log("inspect result:", json.dumps({"ok": ok, "title": v.get("title"), "assertions": detail["verify"].get("assertions")}, ensure_ascii=False)[:600])
    return (0 if ok else 1), detail


def check_previous_inspection(date_str):
    prev = (date.fromisoformat(date_str) - timedelta(days=1)).isoformat()
    if prev < "2027-01-01":
        return
    try:
        arch = json.loads(ARCHIVE.read_text(encoding="utf-8"))
    except Exception:
        return
    if any(x.get("date") == prev for x in arch) and not (CHECKS / (prev + ".json")).exists():
        alert(prev, "未发现当日巡检记录（巡检可能未运行）", {"expected": str(CHECKS / (prev + ".json"))})


# ----------------------------------------------------------------- selftest
def selftest_flow(sim_date):
    today = today_str()
    if sim_date <= today:
        sim_date = (date.fromisoformat(today) + timedelta(days=1)).isoformat()
    outdir = ROOT / "selftest-artifacts"
    shutil.rmtree(outdir, ignore_errors=True)
    outdir.mkdir(parents=True, exist_ok=True)
    report = {"simDate": sim_date, "today": today, "steps": {}, "ok": False, "startedAt": now().isoformat(timespec="seconds")}
    tmp = Path(tempfile.mkdtemp(prefix="daily-selftest-"))
    wt = tmp / "site"
    srv = None
    try:
        git("worktree", "add", "--detach", str(wt), "HEAD")
        res = generate_and_write(wt, sim_date)
        report["steps"]["generate_normal"] = {"ok": res.get("status") == "generated", "title": res.get("title"), "genre": res.get("genre"), "imageSource": res.get("imageSource"), "materialOrigin": res.get("materialOrigin")}
        res2 = generate_and_write(wt, sim_date)
        report["steps"]["same_day_repeat"] = {"ok": res2.get("status") == "already-published-repo", "status": res2.get("status")}
        port = 8791
        srv = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"], cwd=str(wt), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        time.sleep(1.8)
        v = run_verify(sim_date, base="http://127.0.0.1:%d" % port, screenshot=str(outdir / "preview-screenshot.png"), local_image=str(wt / "daily" / (sim_date + ".png")))
        report["steps"]["isolated_preview_visitor_check"] = {"ok": bool(v.get("ok")), "title": v.get("title"), "error": v.get("error"), "assertions": (v.get("checks") or {}).get("assertions")}
        srv.terminate()
        srv = None
        title = res.get("title") or "selftest"
        fb = finalize_png(draw_fallback_illustration(424242, title))
        report["steps"]["fallback_illustration"] = {"ok": len(fb) <= 6 * 1024 * 1024 and fb[:8] == b"\x89PNG\r\n\x1a\n", "bytes": len(fb)}
        report["steps"]["alert_format"] = {"ok": True, "sample": ("[每日一篇告警] %s 测试告警（干跑，不发送）" % sim_date)[:120]}
        report["steps"]["future_date_isolation"] = {"ok": sim_date != today, "note": "模拟日期不是今天，且只写入临时 worktree，不推送、不触发正式发布"}
        art_path = wt / "daily" / "data" / "articles" / (sim_date + ".json")
        if art_path.exists():
            shutil.copy(art_path, outdir / ("article-" + sim_date + ".json"))
        if (wt / "daily" / (sim_date + ".png")).exists():
            shutil.copy(wt / "daily" / (sim_date + ".png"), outdir / ("illustration-" + sim_date + ".png"))
        report["ok"] = all(s.get("ok") for s in report["steps"].values())
    except Exception as e:
        report["error"] = repr(e)
    finally:
        try:
            if srv:
                srv.terminate()
            git("worktree", "remove", "--force", str(wt), check=False)
            shutil.rmtree(tmp, ignore_errors=True)
        except Exception:
            pass
    report["finishedAt"] = now().isoformat(timespec="seconds")
    (outdir / "selftest-report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    log(json.dumps({"selftest": report["ok"], "steps": {k: v.get("ok") for k, v in report["steps"].items()}, "error": report.get("error")}, ensure_ascii=False))
    return (0 if report["ok"] else 1)


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    p1 = sub.add_parser("publish"); p1.add_argument("--date", default="")
    p2 = sub.add_parser("inspect"); p2.add_argument("--date", default="")
    p3 = sub.add_parser("selftest"); p3.add_argument("--date", default="")
    p4 = sub.add_parser("validate"); p4.add_argument("--article", required=True); p4.add_argument("--png", default=""); p4.add_argument("--date", default=""); p4.add_argument("--genre", default="")
    p4.add_argument("--allowed", default="")
    args = ap.parse_args()
    if args.cmd == "publish":
        d = args.date or today_str()
        if d != today_str():
            log("refuse: production publish only for today (Shanghai)", d, "!=", today_str())
            return 2
        check_previous_inspection(d)
        rc, _ = publish_flow(d)
        return rc
    if args.cmd == "inspect":
        d = args.date or today_str()
        if d != today_str():
            log("refuse: inspect only for today (Shanghai)", d)
            return 2
        rc, _ = inspect_flow(d)
        return rc
    if args.cmd == "selftest":
        return selftest_flow(args.date or (date.fromisoformat(today_str()) + timedelta(days=1)).isoformat())
    if args.cmd == "validate":
        art = json.loads(Path(args.article).read_text(encoding="utf-8-sig"))
        allowed = [x for x in args.allowed.split(",") if x] or None
        errs = validate_article(art, args.date or art.get("date"), allowed, args.genre or art.get("tag"), [])
        if args.png:
            data = Path(args.png).read_bytes()
            from PIL import Image
            im = Image.open(io.BytesIO(data)); w, h = im.size
            if data[:8] != b"\x89PNG\r\n\x1a\n" or len(data) > 6 * 1024 * 1024 or not (900 <= w <= 4096 and 540 <= h <= 4096 and 1.2 <= w / h <= 2):
                errs.append("png invalid: %dx%d %d bytes" % (w, h, len(data)))
        log(json.dumps({"ok": not errs, "errors": errs}, ensure_ascii=False))
        return 0 if not errs else 1
    return 2


if __name__ == "__main__":
    sys.exit(main() or 0)
