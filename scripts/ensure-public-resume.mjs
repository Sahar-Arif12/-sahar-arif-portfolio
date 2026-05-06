/**
 * Ensures a PDF exists at public/<name> before dev/build so /resume downloads work on Netlify & preview.
 * Reads VITE_RESUME_FILENAME from the environment (Netlify/local .env); defaults to resume.pdf.
 * Skips if the file already exists and looks like a real CV (> 400 bytes).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

const filename =
  String(process.env.VITE_RESUME_FILENAME ?? "")
    .trim()
    .replace(/^\/+/, "") || "resume.pdf";

const outPath = path.join(publicDir, filename);

if (fs.existsSync(outPath) && fs.statSync(outPath).size > 400) {
  process.exit(0);
}

function minimalPdf() {
  const header = Buffer.concat([
    Buffer.from("%PDF-1.4\n", "utf8"),
    Buffer.from([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]),
  ]);

  const o1 = Buffer.from("1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n", "utf8");
  const o2 = Buffer.from("2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n", "utf8");
  const o3 = Buffer.from(
    "3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>endobj\n",
    "utf8"
  );
  const streamBody = Buffer.from(
    "BT\n/F1 14 Tf\n72 720 Td\n(Replace with your full CV - Sahar Arif)\nTj\nET\n",
    "utf8"
  );
  const o4 = Buffer.concat([
    Buffer.from(`4 0 obj<< /Length ${streamBody.length} >>stream\n`, "utf8"),
    streamBody,
    Buffer.from("endstream\nendobj\n", "utf8"),
  ]);
  const o5 = Buffer.from("5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj\n", "utf8");

  const objects = [o1, o2, o3, o4, o5];
  const body = Buffer.concat([header, ...objects]);

  const xrefOffsets = [];
  let pos = header.length;
  for (const o of objects) {
    xrefOffsets.push(pos);
    pos += o.length;
  }

  const xrefStart = body.length;
  let xref = "xref\n0 6\n0000000000 65535 f \n";
  for (const off of xrefOffsets) {
    xref += `${String(off).padStart(10, "0")} 00000 n \n`;
  }
  const xrefBuf = Buffer.from(xref, "utf8");
  const trailer = Buffer.from(`trailer<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`, "utf8");

  return Buffer.concat([body, xrefBuf, trailer]);
}

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(outPath, minimalPdf());
console.log(`[ensure-public-resume] wrote placeholder ${path.relative(process.cwd(), outPath)} — replace with your real PDF`);
