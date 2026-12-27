from PyPDF2 import PdfReader
for name in ["04_2026_TET_WITH_GS_APT_503.pdf", "07_2026_GR_II_GS_TAMIL.pdf"]:
    path = f"tnpsc/raw_pdfs/{name}"
    r = PdfReader(path)
    out = []
    for i, page in enumerate(r.pages, 1):
        try:
            txt = page.extract_text() or ""
        except Exception as e:
            txt = f"[EXTRACT_ERROR page {i}]\n"
        out.append("\n===== PAGE {i} =====\n".format(i=i) + txt)
    full = "\n".join(out)
    base = name.replace(".pdf", "")
    with open("tnpsc/{}.txt".format(base), "w", encoding="utf-8") as f:
        f.write(full)
    print("extracted:", base, len(full), "chars")
