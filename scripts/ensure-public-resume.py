#!/usr/bin/env python3
"""Mirror of ensure-public-resume.mjs — run if Node isn't available."""
import os
from pathlib import Path

public = Path(__file__).resolve().parent.parent / "public"
name = os.environ.get("VITE_RESUME_FILENAME", "").strip().lstrip("/") or "resume.pdf"
out = public / name

if out.exists() and out.stat().st_size > 400:
    raise SystemExit(0)

header = b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"
o1 = b"1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n"
o2 = b"2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n"
o3 = b"3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>endobj\n"
body = b"BT\n/F1 14 Tf\n72 720 Td\n(Replace with your full CV - Sahar Arif)\nTj\nET\n"
o4 = b"4 0 obj<< /Length %d >>stream\n" % len(body) + body + b"endstream\nendobj\n"
o5 = b"5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj\n"
objects = [o1, o2, o3, o4, o5]
body_pdf = header + b"".join(objects)

pos = len(header)
xref_offsets = []
for o in objects:
    xref_offsets.append(pos)
    pos += len(o)

xref_pos = len(body_pdf)
xref = b"xref\n0 6\n0000000000 65535 f \n" + b"".join(f"{o:010d} 00000 n \n".encode() for o in xref_offsets)
trailer = b"trailer<< /Size 6 /Root 1 0 R >>\nstartxref\n" + str(xref_pos).encode() + b"\n%%EOF\n"

public.mkdir(parents=True, exist_ok=True)
out.write_bytes(body_pdf + xref + trailer)
print(f"[ensure-public-resume] wrote {out}")
