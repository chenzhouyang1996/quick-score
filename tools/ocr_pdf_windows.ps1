[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [string]$PdfPath,

  [string]$OutputDir = ".\ocr_output",

  [int]$StartPage = 1,

  [int]$EndPage = 0,

  [int]$RenderWidth = 2200,

  [string]$LanguageTag = "zh-Hans-CN",

  [switch]$WritePerPageText,

  [switch]$WritePageImages
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Runtime.WindowsRuntime

[Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime] | Out-Null
[Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime] | Out-Null
[Windows.Data.Pdf.PdfPageRenderOptions, Windows.Data.Pdf, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime] | Out-Null
[Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType = WindowsRuntime] | Out-Null
[Windows.Graphics.Imaging.BitmapEncoder, Windows.Graphics.Imaging, ContentType = WindowsRuntime] | Out-Null
[Windows.Graphics.Imaging.BitmapPixelFormat, Windows.Graphics.Imaging, ContentType = WindowsRuntime] | Out-Null
[Windows.Graphics.Imaging.BitmapAlphaMode, Windows.Graphics.Imaging, ContentType = WindowsRuntime] | Out-Null
[Windows.Graphics.Imaging.SoftwareBitmap, Windows.Foundation, ContentType = WindowsRuntime] | Out-Null
[Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime] | Out-Null
[Windows.Globalization.Language, Windows.Globalization, ContentType = WindowsRuntime] | Out-Null

$asTaskGeneric = [System.WindowsRuntimeSystemExtensions].GetMethods() |
  Where-Object { $_.Name -eq "AsTask" -and $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 } |
  Select-Object -First 1

$asTaskAction = [System.WindowsRuntimeSystemExtensions].GetMethods() |
  Where-Object { $_.Name -eq "AsTask" -and -not $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 } |
  Select-Object -First 1

function Await-Op {
  param(
    [Parameter(Mandatory = $true)]
    $Operation,

    [Parameter(Mandatory = $true)]
    [Type]$ResultType
  )

  $method = $asTaskGeneric.MakeGenericMethod($ResultType)
  $task = $method.Invoke($null, @($Operation))
  $task.Wait()
  return $task.Result
}

function Await-Action {
  param(
    [Parameter(Mandatory = $true)]
    $Operation
  )

  $task = $asTaskAction.Invoke($null, @($Operation))
  $task.Wait() | Out-Null
}

function Get-OcrEngine {
  param(
    [Parameter(Mandatory = $true)]
    [string]$RequestedLanguageTag
  )

  $available = [Windows.Media.Ocr.OcrEngine]::AvailableRecognizerLanguages
  $requested = $available | Where-Object { $_.LanguageTag -eq $RequestedLanguageTag } | Select-Object -First 1

  if ($null -eq $requested) {
    $requested = $available | Select-Object -First 1
  }

  if ($null -eq $requested) {
    throw "No OCR recognizer languages are available on this Windows installation."
  }

  $engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage($requested)
  if ($null -eq $engine) {
    throw "Failed to create OCR engine for language $($requested.LanguageTag)."
  }

  return @{
    Engine = $engine
    Language = $requested.LanguageTag
  }
}

function Save-StreamAsPng {
  param(
    [Parameter(Mandatory = $true)]
    [Windows.Storage.Streams.InMemoryRandomAccessStream]$SourceStream,

    [Parameter(Mandatory = $true)]
    [string]$OutputPath
  )

  $SourceStream.Seek(0)
  $decoder = Await-Op ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($SourceStream)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $bitmap = Await-Op ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])

  $target = [System.IO.File]::Open($OutputPath, [System.IO.FileMode]::Create, [System.IO.FileAccess]::ReadWrite)
  try {
    $netStream = $target.AsOutputStream()
    $encoder = Await-Op (
      [Windows.Graphics.Imaging.BitmapEncoder]::CreateAsync(
        [Windows.Graphics.Imaging.BitmapEncoder]::PngEncoderId,
        $netStream
      )
    ) ([Windows.Graphics.Imaging.BitmapEncoder])
    $encoder.SetSoftwareBitmap($bitmap)
    Await-Action ($encoder.FlushAsync())
    Await-Action ($netStream.FlushAsync())
  }
  finally {
    $target.Dispose()
  }
}

$resolvedPdfPath = (Resolve-Path $PdfPath).Path
$outputRoot = Resolve-Path -LiteralPath (New-Item -ItemType Directory -Force -Path $OutputDir)
$pagesDir = Join-Path $outputRoot "pages"
$imagesDir = Join-Path $outputRoot "images"

if ($WritePerPageText) {
  New-Item -ItemType Directory -Force -Path $pagesDir | Out-Null
}

if ($WritePageImages) {
  New-Item -ItemType Directory -Force -Path $imagesDir | Out-Null
}

$ocr = Get-OcrEngine -RequestedLanguageTag $LanguageTag
$engine = $ocr.Engine
$effectiveLanguage = $ocr.Language

$file = Await-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync($resolvedPdfPath)) ([Windows.Storage.StorageFile])
$document = Await-Op ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($file)) ([Windows.Data.Pdf.PdfDocument])

$pageCount = [int]$document.PageCount
if ($EndPage -le 0 -or $EndPage -gt $pageCount) {
  $EndPage = $pageCount
}

if ($StartPage -lt 1 -or $StartPage -gt $pageCount) {
  throw "StartPage $StartPage is outside the valid range 1..$pageCount."
}

if ($EndPage -lt $StartPage) {
  throw "EndPage $EndPage must be greater than or equal to StartPage $StartPage."
}

$baseName = [System.IO.Path]::GetFileNameWithoutExtension($resolvedPdfPath)
$combinedTextPath = Join-Path $outputRoot "$baseName.ocr.txt"
$combinedJsonPath = Join-Path $outputRoot "$baseName.ocr.json"

$pageResults = New-Object System.Collections.Generic.List[object]
$combinedLines = New-Object System.Collections.Generic.List[string]

Write-Host "OCR source: $resolvedPdfPath"
Write-Host "Pages: $StartPage..$EndPage / $pageCount"
Write-Host "Language: $effectiveLanguage"
Write-Host "RenderWidth: $RenderWidth"

for ($pageNumber = $StartPage; $pageNumber -le $EndPage; $pageNumber++) {
  $zeroBased = $pageNumber - 1
  $page = $document.GetPage($zeroBased)

  try {
    $stream = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
    $renderOptions = New-Object Windows.Data.Pdf.PdfPageRenderOptions

    $targetHeight = [int][Math]::Round(($page.Size.Height / $page.Size.Width) * $RenderWidth)
    $renderOptions.DestinationWidth = [uint32]$RenderWidth
    $renderOptions.DestinationHeight = [uint32]([Math]::Max($targetHeight, 1))

    Await-Action ($page.RenderToStreamAsync($stream, $renderOptions))
    $stream.Seek(0)

    $decoder = Await-Op ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
    $bitmap = Await-Op ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    $ocrResult = Await-Op ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])

    $rawText = ""
    if ($null -ne $ocrResult -and $null -ne $ocrResult.Text) {
      $rawText = $ocrResult.Text
    }
    $text = $rawText.Trim()
    $record = [pscustomobject]@{
      page = $pageNumber
      characterCount = $text.Length
      text = $text
    }
    $pageResults.Add($record)

    $combinedLines.Add("===== PAGE $pageNumber =====")
    $combinedLines.Add($text)
    $combinedLines.Add("")

    if ($WritePerPageText) {
      $pageTextPath = Join-Path $pagesDir ("page-{0:d4}.txt" -f $pageNumber)
      Set-Content -Path $pageTextPath -Value $text -Encoding UTF8
    }

    if ($WritePageImages) {
      $imagePath = Join-Path $imagesDir ("page-{0:d4}.png" -f $pageNumber)
      Save-StreamAsPng -SourceStream $stream -OutputPath $imagePath
    }

    Write-Host ("OCR page {0}/{1} chars={2}" -f $pageNumber, $EndPage, $text.Length)
  }
  finally {
    if ($null -ne $page) {
      $page.Dispose()
    }
  }
}

Set-Content -Path $combinedTextPath -Value $combinedLines -Encoding UTF8
$pageResults | ConvertTo-Json -Depth 4 | Set-Content -Path $combinedJsonPath -Encoding UTF8

Write-Host ""
Write-Host "Done."
Write-Host "Combined text: $combinedTextPath"
Write-Host "Per-page json: $combinedJsonPath"
