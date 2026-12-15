# Persian PDF Copy Check

Open the supplied standalone HTML in a current desktop browser. It runs offline; no service, installation, API, account or file upload is required. Select a PDF, choose one page, and compare the PDF.js text extraction with up to three expected strings.

- Exact digit checks normalize Persian and Arabic-Indic digits to ASCII without changing order. Numeric expectations match a whole digit run, so `123` does not match inside `0123`.
- “Reversed order found” means the exact reverse exists as a digit run and the expected run does not. It does not diagnose the authoring tool or prove a defect in the PDF, especially if several IDs occur on the page. Other phrases use whitespace-normalized substring checks.
- The extracted pane is PDF.js output, not a reconstruction of intended reading order or proof of the clipboard behavior of other viewers. Scanned pages are not OCRed; password-protected/oversized files are rejected. Font substitution, missing CMaps and extraction ordering may vary by document. A visual preview is supplemental.
- Synthetic samples use identical visible vector digit outlines with different invisible text mappings. They use ASCII glyphs for deterministic contrast, not real enterprise Persian PDFs. The checker accepts both Persian and Arabic-Indic digits in expected input.
- No PDF is repaired. Keep sensitive documents local. Preview canvas may use browser fonts instead of embedded fonts.

## Run locally

Node 24: `npm ci && npm run build`. Open `dist/index.html` or run `npm run dev`. For the browser smoke test, set `CHROMIUM` to an installed Chromium binary if needed, then run `npm run smoke`. Samples can be regenerated with `node make-fixtures.mjs`.
