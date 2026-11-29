"""Ghép src/app.html + src/guide.js thành index.html.

python3 build.py                         -> index.html (người đọc tự mở PDF)
python3 build.py --embed book.json OUT   -> file HTML có sẵn văn bản sách (chỉ dùng cá nhân, không commit)
"""
import sys, json
from pathlib import Path
here = Path(__file__).parent
app = (here / "src/app.html").read_text(encoding="utf-8")
guide = (here / "src/guide.js").read_text(encoding="utf-8").replace("</", "<\\/")
out = app.replace("/*__GUIDE__*/", guide)
if len(sys.argv) >= 4 and sys.argv[1] == "--embed":
    data = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))
    js = "window.BOOK_DATA=" + json.dumps(data, ensure_ascii=False).replace("</", "<\\/") + ";"
    target = Path(sys.argv[3])
    target.write_text(out.replace("/*__BOOK__*/", js), encoding="utf-8")
else:
    target = here / "index.html"
    target.write_text(out.replace("/*__BOOK__*/", ""), encoding="utf-8")
print("built", target, target.stat().st_size, "bytes")
