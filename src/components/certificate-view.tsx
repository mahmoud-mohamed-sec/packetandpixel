"use client";

import { Download, ExternalLink, FileImage, Printer } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CertText } from "@/lib/cert-i18n";

export type CertData = {
  lang: "ar" | "en";
  name: string;
  course: string;
  dateText: string;
  issueYear: number;
  issueMonth: number;
  studentId: string;
  code: string;
  verifyUrl: string;
  verifyShort: string;
  qr: string;
};

const W = 2000;
const H = 1414; // A4 landscape ratio
const INK = "#0a0a0a";
const YELLOW = "#f9cc0e";
const CREAM = "#fbf7ec";
const MUTED = "#6b6451";
const SANS = '"Readex Pro", ui-sans-serif, system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function fit(ctx: CanvasRenderingContext2D, text: string, weight: number, start: number, maxW: number, min = 48) {
  let size = start;
  ctx.font = `${weight} ${size}px ${SANS}`;
  while (ctx.measureText(text).width > maxW && size > min) {
    size -= 4;
    ctx.font = `${weight} ${size}px ${SANS}`;
  }
  return size;
}

/** Splits text into at most two lines that fit the width. */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  if (ctx.measureText(text).width <= maxW) return [text];
  const words = text.split(/\s+/);
  let line = "";
  const lines: string[] = [];
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

async function draw(canvas: HTMLCanvasElement, d: CertData, t: CertText) {
  try {
    await Promise.all([
      document.fonts.load(`700 60px "Readex Pro"`, "شهادة Certificate"),
      document.fonts.load(`400 30px "Readex Pro"`, "شهادة Certificate"),
      document.fonts.load(`500 30px "JetBrains Mono"`, "PP-ABCDE"),
    ]);
  } catch {
    /* fall back to system fonts */
  }
  const [logo, qr] = await Promise.all([loadImage("/brand/logo.webp"), loadImage(d.qr)]);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = W;
  canvas.height = H;
  const dir = d.lang === "ar" ? "rtl" : "ltr";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // Paper, then a black frame with a yellow inner rule.
  ctx.fillStyle = CREAM;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = INK;
  ctx.fillRect(36, 36, W - 72, H - 72);
  ctx.fillStyle = CREAM;
  ctx.fillRect(60, 60, W - 120, H - 120);
  ctx.strokeStyle = YELLOW;
  ctx.lineWidth = 8;
  ctx.strokeRect(84, 84, W - 168, H - 168);

  // Pixel-grid corner motifs, the same pattern as the logo.
  const grid = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 1];
  const drawGrid = (x: number, y: number, flipX: boolean, flipY: boolean) => {
    const s = 26;
    grid.forEach((on, i) => {
      let cx = i % 4;
      let cy = Math.floor(i / 4);
      if (flipX) cx = 3 - cx;
      if (flipY) cy = 2 - cy;
      ctx.fillStyle = on ? YELLOW : "#e9e0c8";
      ctx.fillRect(x + cx * (s + 4), y + cy * (s + 4), s, s);
    });
  };
  drawGrid(120, 120, false, false);
  drawGrid(W - 120 - 4 * 30 + 4, 120, true, false);
  drawGrid(120, H - 120 - 3 * 30 + 4, false, true);
  drawGrid(W - 120 - 4 * 30 + 4, H - 120 - 3 * 30 + 4, true, true);

  // Logo
  if (logo) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, 215, 78, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(logo, W / 2 - 78, 215 - 78, 156, 156);
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(W / 2, 215, 78, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.direction = dir;
  ctx.fillStyle = INK;
  ctx.font = `700 88px ${SANS}`;
  ctx.fillText(t.title, W / 2, 400);
  ctx.fillStyle = YELLOW;
  ctx.fillRect(W / 2 - 90, 430, 180, 10);

  ctx.fillStyle = MUTED;
  ctx.font = `400 40px ${SANS}`;
  ctx.fillText(t.awardedTo, W / 2, 520);

  // Student name
  ctx.fillStyle = INK;
  const size = fit(ctx, d.name, 700, 124, 1400);
  ctx.fillText(d.name, W / 2, 650);
  const nw = Math.min(ctx.measureText(d.name).width + 80, 1500);
  ctx.fillStyle = YELLOW;
  ctx.fillRect(W / 2 - nw / 2, 650 + size * 0.22, nw, 6);

  ctx.fillStyle = MUTED;
  ctx.font = `400 40px ${SANS}`;
  ctx.fillText(t.completed, W / 2, 770);

  ctx.fillStyle = INK;
  ctx.font = `600 62px ${SANS}`;
  const lines = wrap(ctx, d.course, 1450);
  lines.forEach((l, i) => ctx.fillText(l, W / 2, 860 + i * 78));

  // Three columns: date, QR, student id.
  const baseY = 985;
  const col = (cx: number, label: string, value: string, mono = false) => {
    ctx.direction = mono ? "ltr" : dir;
    ctx.fillStyle = MUTED;
    ctx.font = `400 32px ${SANS}`;
    ctx.fillText(label, cx, baseY + 70);
    ctx.fillStyle = INK;
    ctx.font = mono ? `500 40px ${MONO}` : `600 40px ${SANS}`;
    ctx.fillText(value, cx, baseY + 126);
    ctx.fillStyle = INK;
    ctx.fillRect(cx - 190, baseY + 30, 380, 3);
  };
  col(430, t.issued, d.dateText);
  col(W - 430, t.studentId, d.studentId, true);

  if (qr) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(W / 2 - 112, baseY - 24, 224, 224);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.strokeRect(W / 2 - 112, baseY - 24, 224, 224);
    ctx.drawImage(qr, W / 2 - 100, baseY - 12, 200, 200);
  }

  ctx.direction = "ltr";
  ctx.fillStyle = INK;
  ctx.font = `500 36px ${MONO}`;
  ctx.fillText(d.code, W / 2, baseY + 240);
  ctx.fillStyle = MUTED;
  ctx.font = `400 28px ${SANS}`;
  ctx.direction = dir;
  ctx.fillText(`${t.verifyAt} ${d.verifyShort}`, W / 2, baseY + 282);
  ctx.fillStyle = INK;
  ctx.font = `600 26px ${SANS}`;
  ctx.fillText(t.academy, W / 2, baseY + 322);
}

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

const toBlob = (c: HTMLCanvasElement) =>
  new Promise<Blob>((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error("blob"))), "image/png"));

export function CertificateView({ data, t }: { data: CertData; t: CertText }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    if (ref.current) draw(ref.current, data, t).then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, [data, t]);

  const base = `packetandpixel-certificate-${data.code}`;

  async function savePng() {
    if (!ref.current) return;
    setBusy(true);
    try {
      download(await toBlob(ref.current), `${base}.png`);
    } finally {
      setBusy(false);
    }
  }

  async function savePdf() {
    if (!ref.current) return;
    setBusy(true);
    try {
      const { PDFDocument } = await import("pdf-lib");
      const pdf = await PDFDocument.create();
      pdf.setTitle(`${data.course} - ${data.name}`);
      pdf.setAuthor("Packet And Pixel");
      const png = await pdf.embedPng(await (await toBlob(ref.current)).arrayBuffer());
      const pw = 841.89;
      const ph = 595.28;
      const page = pdf.addPage([pw, ph]);
      page.drawImage(png, { x: 0, y: 0, width: pw, height: ph });
      const bytes = await pdf.save();
      download(new Blob([bytes as BlobPart], { type: "application/pdf" }), `${base}.pdf`);
    } finally {
      setBusy(false);
    }
  }

  const linkedin =
    "https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME" +
    `&name=${encodeURIComponent(data.course)}` +
    `&organizationName=${encodeURIComponent("Packet And Pixel")}` +
    `&issueYear=${data.issueYear}&issueMonth=${data.issueMonth}` +
    `&certUrl=${encodeURIComponent(data.verifyUrl)}&certId=${encodeURIComponent(data.code)}`;

  const btn =
    "inline-flex h-11 items-center gap-2 rounded-lg px-5 font-semibold disabled:opacity-60";
  return (
    <div>
      <div className="cert-print overflow-hidden rounded-2xl border border-line shadow-lg print:rounded-none print:border-0 print:shadow-none">
        <canvas
          ref={ref}
          width={W}
          height={H}
          className="block h-auto w-full"
          role="img"
          aria-label={`${t.title}: ${data.name}, ${data.course}`}
        />
      </div>
      <div className="no-print mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={savePdf} disabled={!ready || busy} className={`${btn} bg-brand text-on-brand hover:bg-brand-strong`}>
          <Download size={18} aria-hidden />
          {busy ? t.preparing : t.downloadPdf}
        </button>
        <button type="button" onClick={savePng} disabled={!ready || busy} className={`${btn} border border-line bg-surface hover:bg-surface-2`}>
          <FileImage size={18} aria-hidden />
          {t.downloadImage}
        </button>
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className={`${btn} border border-line bg-surface hover:bg-surface-2`}>
          <ExternalLink size={18} aria-hidden />
          {t.linkedin}
        </a>
        <button type="button" onClick={() => window.print()} className={`${btn} border border-line bg-surface hover:bg-surface-2`}>
          <Printer size={18} aria-hidden />
          {t.print}
        </button>
      </div>
    </div>
  );
}
