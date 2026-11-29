"""Ghép src/app.html + src/guide.js thành index.html (một file duy nhất)."""
from pathlib import Path
here = Path(__file__).parent
app = (here / "src/app.html").read_text(encoding="utf-8")
guide = (here / "src/guide.js").read_text(encoding="utf-8").replace("</", "<\\/")
(here / "index.html").write_text(app.replace("/*__GUIDE__*/", guide), encoding="utf-8")
print("built index.html", len(app) + len(guide), "chars")
