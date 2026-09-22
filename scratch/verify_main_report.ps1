$word = New-Object -ComObject Word.Application
$word.Visible = $false
# Set display alerts to true or capture errors
$word.DisplayAlerts = [Microsoft.Office.Interop.Word.WdAlertLevel]::wdAlertsNone

$docPath = Join-Path (Get-Location).Path "SubmitBridge_Project_Report_60_80_Pages.docx"
Write-Host "Testing opening: $docPath"

try {
    $doc = $word.Documents.Open($docPath)
    $pageCount = $doc.ComputeStatistics(2)
    Write-Host "SUCCESS: Document opened cleanly!"
    Write-Host "Total Page Count in Word:" $pageCount
    $doc.Close([ref]$false)
} catch {
    Write-Host "WORD ERROR OCCURRED:" $_.Exception.Message
} finally {
    $word.Quit()
}
