"""Offer revision prompts for a Chinese draft. Never rewrites input or gates publishing."""
import json
import re
import sys
from pathlib import Path
from statistics import median

HEADING = "写完之后，我还想和你聊两句"


def parse(text):
    if text.lstrip().startswith(("{", "[")):
        draft = json.loads(text)
        items = draft.get("paragraphs") if isinstance(draft, dict) else draft
        if not isinstance(items, list) or not all(isinstance(s, str) for s in items):
            raise ValueError("稿件需要 paragraphs 字符串数组")
    else:
        items = text.splitlines()
    items = [s.strip() for s in items if s.strip()]
    end = next((i for i, p in enumerate(items) if p.lstrip("# ").strip() == HEADING), len(items))
    return items[:end]


def review(ps):
    sizes = [len(re.sub(r"\s+", "", p)) for p in ps]
    runs, start = [], None
    for i, p in enumerate(ps + [""]):
        small = i < len(ps) and sizes[i] <= 24 and not re.match(r'^(?:[“「『"]|.{1,6}(?:说|问|答)道?[：:])', p)
        if small and start is None:
            start = i
        elif not small and start is not None:
            if i - start >= 3:
                runs.append([start + 1, i])
            start = None
    return {"正文段数": len(ps), "段长中位数": median(sizes) if sizes else 0,
            "连续短段，试读合段版": runs,
            "重复起句，核对是否有意": [i+1 for i in range(1,len(ps)) if len(ps[i])>=5 and ps[i-1][:5]==ps[i][:5]],
            "读者是否早已看懂": [i+1 for i,p in enumerate(ps) if re.search(r"这(?:个故事|件事)告诉|你会发现|真正的意义|这让我们明白|这正是人生",p)]}


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("python rhythm.py 稿件.txt 或 稿件.json")
    sys.stdout.reconfigure(encoding="utf-8")
    print(json.dumps(review(parse(Path(sys.argv[1]).read_text(encoding="utf-8-sig"))), ensure_ascii=False))

