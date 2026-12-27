from PyPDF2 import PdfReader
import os

path = r"C:\Users\edpac\Downloads\tnpsc\ocr\15_04_2017_jailor_gt.pdf"
out = []
r = PdfReader(path)
for i, page in enumerate(r.pages, 1):
    try:
        txt = page.extract_text() or ""
    except Exception as e:
        txt = f"[EXTRACT_ERROR page {i}]\n"
    out.append(f"\n===== PAGE {i} =====\n{txt}")
full = "\n".join(out)
with open("tnpsc/15_04_2017_jailor_gt.txt", "w", encoding="utf-8") as f:
    f.write(full)
print("extracted chars:", len(full))
