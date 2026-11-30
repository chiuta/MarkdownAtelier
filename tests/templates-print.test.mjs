// MarkdownAtelier 2.5.0 — șabloane (CV, raport, scrisoare), fișă interactivă de sintaxă, PDF curat (print CSS).
// Rulare: node tests/templates-print.test.mjs  (PW_ROOT, CHROMIUM_PATH, FFF_AXE; `pdftotext` opțional pentru verificarea PDF-ului)
import {createRequire} from "module"; import {fileURLToPath} from "url"; import path from "path"; import fs from "fs"; import os from "os";
import {execFileSync} from "child_process";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const here = path.dirname(fileURLToPath(import.meta.url)); const URL_ = "file://" + path.resolve(here, "../index.html");
const AXE = process.env.FFF_AXE || process.env.AXE_PATH;
let ok = 0, bad = 0; const check = (n, c, x) => { if (c) { ok++; console.log("  ok   " + n); } else { bad++; console.log("  FAIL " + n + (x !== undefined ? "  -> " + JSON.stringify(x) : "")); } };
const has = c => { try { execFileSync("which", [c], {stdio: "ignore"}); return true; } catch { return false; } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ma25-"));
const LANGS = ["ro", "en", "fr", "it", "es", "pt", "de", "hu"];
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const ctx = await b.newContext({viewport: {width: 1280, height: 900}, acceptDownloads: true, locale: "en-US"}); const reqs = [];
await ctx.route(/^https?:/, r => { reqs.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); const errs = [];
p.on("pageerror", e => errs.push(String(e)));
await p.goto(URL_); await p.waitForTimeout(900);

// ── structură identică în 8 limbi
const struct = await p.evaluate(() => { const o = {}; for (const lg of LI8) for (const k of MA25.KINDS) { const m = MA25.build(k, lg); o[lg + ":" + k] = {h2: (m.match(/^## /gm) || []).length, h1: (m.match(/^# /gm) || []).length, undef: /undefined|\bnull\b/.test(m), note: /^<!-- .+ -->/.test(m), len: m.length, br: (m.match(/\[[^\]]+\]/g) || []).length}; } return o; });
for (const k of ["cv", "report", "letter"]) {
  const ref = struct["ro:" + k];
  check("șablon " + k + ": aceeași structură (h1/h2/nr. [câmpuri]) în 8 limbi", LANGS.every(lg => { const s = struct[lg + ":" + k]; return s.h2 === ref.h2 && s.h1 === ref.h1 && !s.undef && s.note && s.len > 200; }), LANGS.map(lg => [lg, struct[lg + ":" + k].h2, struct[lg + ":" + k].h1]));
}
check("fiecare șablon începe cu un comentariu care îl marchează drept șablon", Object.values(struct).every(s => s.note));
// ── UI: deschidere, folosire, descărcare
await p.click("#btnTpl"); await p.waitForTimeout(150);
check("fereastra Șabloane se deschide cu 3 rânduri", await p.evaluate(() => document.getElementById("scrimTpl").classList.contains("show") && document.querySelectorAll("#tplList .tpl-row").length === 3));
check("textul spune că sunt șabloane, nu documente reale", /șabloane, nu documente reale/.test(await p.textContent("#tplDesc")));
if (AXE) {
  await p.evaluate(fs.readFileSync(AXE, "utf8") + "\n;0");
  const ax = await p.evaluate(async () => (await window.axe.run(document.getElementById("scrimTpl"), {resultTypes: ["violations"]})).violations.map(v => v.id + ":" + v.nodes.length));
  check("axe 0 violări în fereastra Șabloane", ax.length === 0, ax);
}
const nDocs = await p.evaluate(() => state.docs.length);
const [dl] = await Promise.all([p.waitForEvent("download"), p.click('[data-tpl-dl="report"]')]);
const dtxt = fs.readFileSync(await dl.path(), "utf8");
check("descărcare sablon-report.md = textul șablonului", dl.suggestedFilename() === "sablon-report.md" && dtxt === await p.evaluate(() => MA25.build("report")));
await p.click('[data-tpl="report"]'); await p.waitForTimeout(250);
const r = await p.evaluate(() => ({n: state.docs.length, title: state.docs[0].title, ed: editor.value.slice(0, 60), h2: document.querySelectorAll("#md h2").length, tbl: document.querySelectorAll("#md table").length, th: document.querySelectorAll("#md thead th").length, closed: !document.getElementById("scrimTpl").classList.contains("show")}));
check("document nou din șablon, titlu = „Raport”, fereastră închisă", r.n === nDocs + 1 && r.title === "Raport" && r.closed, r);
check("previzualizare: cuprins + secțiuni + tabel cu 3 coloane", r.tbl === 1 && r.th === 3 && r.h2 >= 6, r);
const setLang = lg => p.evaluate(l => { const s = document.getElementById("langSel"); s.value = l; s.dispatchEvent(new Event("change", {bubbles: true})); closeAll(); }, lg);
// ── limbă schimbată: șabloanele urmează limba
await setLang("de"); await p.waitForTimeout(200);
await p.click("#btnTpl"); await p.waitForTimeout(100);
check("în germană: „Vorlagen” și „Lebenslauf”", /Vorlagen/.test(await p.textContent("#tplHead")) && /Lebenslauf/.test(await p.textContent("#tplList")));
check("titlul butonului din bara de sus urmează limba", await p.getAttribute("#btnTpl", "aria-label") === "Vorlagen");
await p.click('[data-tpl="letter"]'); await p.waitForTimeout(200);
check("scrisoare în germană (Betreff:)", /Betreff:/.test(await p.evaluate(() => editor.value)));
await setLang("ro"); await p.waitForTimeout(150);

// ── fișa interactivă
await p.click("#btnHelp"); await p.waitForTimeout(150);
const cs = await p.evaluate(() => ({rows: document.querySelectorAll("#csList .cs-row").length, table: !!document.querySelector("#csList [data-snip='7']").parentElement.querySelector("table"), math: !!document.querySelector("#csList [data-snip='9']").parentElement.querySelector("math"), head: document.getElementById("csHead").textContent}));
check("fișă: 12 exemple, tabelul și ecuația se randează", cs.rows === 12 && cs.table && cs.math, cs);
if (AXE) {
  const ax = await p.evaluate(async () => (await window.axe.run(document.getElementById("scrimHelp"), {resultTypes: ["violations"]})).violations.map(v => v.id + ":" + v.nodes.length));
  check("axe 0 violări în Ajutor (cu fișa)", ax.length === 0, ax);
}
await p.evaluate(() => { editor.value = "Început"; editor.selectionStart = editor.selectionEnd = 7; });
await p.click('[data-snip="7"]'); await p.waitForTimeout(200);
const ed = await p.evaluate(() => ({v: editor.value, th: document.querySelectorAll("#md thead th").length, closed: !document.getElementById("scrimHelp").classList.contains("show")}));
check("„Inserează” pune tabelul după o linie goală, închide ajutorul, previzualizarea se actualizează", /^Început\n\n\| A \| B \|/.test(ed.v) && ed.th === 2 && ed.closed, ed);

// ── PDF curat
const MD = "# Raport de test\n\nText cu [un link](https://example.org/pagina) și [mail](mailto:a@example.org).\n\n| Col A | Col B |\n|---|---|\n" + Array.from({length: 80}, (_, i) => `| r${i} | v${i} |`).join("\n") + "\n\n```\n" + "x".repeat(300) + "\n```\n";
await p.evaluate(m => { editor.value = m; persist(); render(); window.print = function () {}; exportPdf(m); }, MD);
await p.waitForTimeout(400);
await p.emulateMedia({media: "print"});
const cssChk = await p.evaluate(() => { const a = document.querySelector("#print-area .md a[href^=http]"); const after = getComputedStyle(a, "::after").content; const th = getComputedStyle(document.querySelector("#print-area thead")).display; const pre = getComputedStyle(document.querySelector("#print-area pre")).whiteSpace; return {after, th, pre}; });
check("print: adresa linkului apare după text", /example\.org\/pagina/.test(cssChk.after), cssChk);
check("print: antetul tabelului se repetă (table-header-group)", cssChk.th === "table-header-group", cssChk.th);
check("print: codul se împachetează (pre-wrap)", cssChk.pre === "pre-wrap", cssChk.pre);
const pdf = path.join(tmp, "t.pdf"); await p.pdf({path: pdf, format: "A4", printBackground: true, preferCSSPageSize: true});
check("PDF produs (dimensiune > 5 KB)", fs.statSync(pdf).size > 5000, fs.statSync(pdf).size);
if (has("pdftotext")) {
  const txt = execFileSync("pdftotext", ["-layout", pdf, "-"]).toString();
  check("PDF: conține titlul și adresa linkului", /Raport de test/.test(txt) && /https:\/\/example\.org\/pagina/.test(txt) && /mailto:a@example\.org|a@example\.org/.test(txt));
  const pages = txt.split("\f").filter(x => x.trim());
  check("PDF: tabel lung pe ≥ 2 pagini, antetul „Col A” repetat pe fiecare", pages.length >= 2 && pages.every(pg => /Col A/.test(pg)), pages.map(pg => /Col A/.test(pg)));
  check("PDF: fără text din interfața aplicației (butoane, bare)", !/Documente|Export|Setări/.test(txt), txt.slice(0, 200));
} else console.log("  (omis) pdftotext lipsește");
await p.emulateMedia({media: "screen"});
check("nicio cerere de rețea", reqs.length === 0, reqs);
check("niciun pageerror", errs.length === 0, errs);
await b.close(); console.log(`\nMarkdownAtelier 2.5.0 șabloane+print: ${ok} ok, ${bad} eșuate`); process.exit(bad ? 1 : 0);
