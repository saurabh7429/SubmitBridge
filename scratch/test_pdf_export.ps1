param([string]$InputDocx = "scratch/test_img_fixed.docx", [string]$OutputPdf = "scratch/test_output.pdf")

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = [Microsoft.Office.Interop.Word.WdAlertLevel]::wdAlertsNone

$docPath = (Resolve-Path $InputDocx).Path
$pdfPath = [System.IO.Path]::GetFullPath($OutputPdf)

Write-Host "Converting $docPath to $pdfPath..."

try {
    $doc = $word.Documents.Open($docPath)
    # wdExportFormatPDF = 17
    $doc.ExportAsFixedFormat($pdfPath, 17)
    $doc.Close([ref]$false)
    Write-Host "SUCCESS: PDF created! File size: $((Get-Item $pdfPath).Length) bytes"
} catch {
    Write-Host "PDF EXPORT ERROR: $($_.Exception.Message)"
} finally {
    $word.Quit()
}
