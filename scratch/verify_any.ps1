param([string]$FileName = "SubmitBridge_Project_Report_60_80_Pages.docx")

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = [Microsoft.Office.Interop.Word.WdAlertLevel]::wdAlertsNone

$docPath = Join-Path (Get-Location).Path $FileName
Write-Host "Testing opening: $docPath"

try {
    $doc = $word.Documents.Open($docPath)
    $pageCount = $doc.ComputeStatistics(2)
    Write-Host "SUCCESS: Document opened cleanly!"
    Write-Host "Total Page Count in Word: $pageCount"
    $doc.Close([ref]$false)
} catch {
    Write-Host "WORD ERROR OCCURRED: $($_.Exception.Message)"
} finally {
    $word.Quit()
}
