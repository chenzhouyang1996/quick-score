# Windows OCR Pipeline

This project now includes a local OCR script for scanned PDFs:

- Script: `tools/ocr_pdf_windows.ps1`
- Current tested source: `P3_1777958636962.pdf`
- OCR backend: built-in Windows Runtime OCR (`Windows.Media.Ocr`)

## Quick start

Run a small sample:

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\ocr_pdf_windows.ps1 `
  -PdfPath .\P3_1777958636962.pdf `
  -OutputDir .\P3_papers\ocr_sample `
  -StartPage 1 `
  -EndPage 2 `
  -WritePerPageText
```

Run the whole book:

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\ocr_pdf_windows.ps1 `
  -PdfPath .\P3_1777958636962.pdf `
  -OutputDir .\P3_papers\ocr_full `
  -WritePerPageText
```

## Outputs

The script writes:

- `*.ocr.txt`: combined text with page separators
- `*.ocr.json`: per-page OCR results
- `pages/page-XXXX.txt`: optional per-page text files
- `images/page-XXXX.png`: optional rendered page images

## Notes

- This is designed for scanned PDFs where direct text extraction fails.
- Current machine OCR language availability is limited. The script auto-selects a Windows OCR language if the requested one is unavailable.
- OCR quality is usable for structure extraction, but still noisy enough that downstream cleanup may be needed.
