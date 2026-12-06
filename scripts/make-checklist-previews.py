"""Makes the page pictures shown when someone previews a specification checklist.

Run this again after changing a checklist PDF:  python scripts/make-checklist-previews.py
Needs: pip install pypdfium2 pillow
Then check the page counts in content/downloads.ts.
"""

from pathlib import Path

import pypdfium2

resources = Path(__file__).resolve().parent.parent / "public" / "resources"

for pdf_path in sorted(resources.glob("*-checklist.pdf")):
    out = resources / "previews" / pdf_path.stem
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("page-*.webp"):
        old.unlink()
    pdf = pypdfium2.PdfDocument(pdf_path)
    for number, page in enumerate(pdf, start=1):
        image = page.render(scale=1100 / page.get_width()).to_pil()
        image.save(out / f"page-{number}.webp", "WEBP", quality=80, method=6)
    print(pdf_path.name, len(pdf), "pages")
