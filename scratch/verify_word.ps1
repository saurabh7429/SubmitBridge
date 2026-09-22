$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = [Microsoft.Office.Interop.Word.WdAlertLevel]::wdAlertsNone

$docPath = Join-Path (Get-Location).Path "scratch\test_output.docx"
Write-Host "Testing opening: $docPath"

try {
    $doc = $word.Documents.Open($docPath)
    Write-Host "SUCCESS: Document opened cleanly! Page count:" $doc.ComputeStatistics(2)
    $doc.Close([ref]$false)
} catch {
    Write-Host "WORD ERROR:" $_.Exception.Message
} finally {
    $word.Quit()
}
