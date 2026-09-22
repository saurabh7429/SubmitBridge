$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = [Microsoft.Office.Interop.Word.WdAlertLevel]::wdAlertsNone

$docPath = Join-Path (Get-Location).Path "SubmitBridge_Project_Report_60_80_Pages.docx"
$pdfPath = Join-Path (Get-Location).Path "SubmitBridge_Project_Report_60_80_Pages.pdf"

Write-Host "Converting $docPath to PDF..."
try {
    $doc = $word.Documents.Open($docPath)
    # 17 = wdExportFormatPDF
    $doc.ExportAsFixedFormat($pdfPath, 17)
    $pageCount = $doc.ComputeStatistics(2)
    $doc.Close([ref]$false)
    Write-Host "SUCCESS: PDF Generated Successfully!"
    Write-Host "PDF File Path: $pdfPath"
    Write-Host "Total Pages: $pageCount"
    Write-Host "File Size: $((Get-Item $pdfPath).Length) bytes ($([math]::Round((Get-Item $pdfPath).Length / 1MB, 2)) MB)"
} catch {
    Write-Host "ERROR: $($_.Exception.Message)"
} finally {
    $word.Quit()
}
