import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";

/** Draws the viewer's identity diagonally across every page of a PDF (latin text only). */
export async function readAll(stream: ReadableStream | NodeJS.ReadableStream): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const c of stream as AsyncIterable<Uint8Array>) chunks.push(Buffer.from(c));
  return Buffer.concat(chunks);
}

export async function stampPdf(bytes: Buffer, label: string): Promise<Buffer> {
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const text = label.replace(/[^\x20-\x7E]/g, "").slice(0, 80) || "Packet And Pixel";
  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    for (let y = height * 0.12; y < height; y += height * 0.28) {
      page.drawText(text, {
        x: width * 0.08,
        y,
        size: Math.max(14, width / 28),
        font,
        color: rgb(0.5, 0.5, 0.5),
        opacity: 0.22,
        rotate: degrees(28),
      });
    }
  }
  return Buffer.from(await doc.save());
}
