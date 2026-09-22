$word = New-Object -ComObject Word.Application
$word.Visible = $false
$docPath = (Resolve-Path "SubmitBridge_Project_Report_60_80_Pages.docx").Path
Write-Host "Resolved path: $docPath"
Write-Host "File exists: $(Test-Path $docPath)"
try {
    $doc = $word.Documents.Open($docPath, [ref]$false, [ref]$true) # Open(FileName, ConfirmConversions, ReadOnly)
    $pages = $doc.ComputeStatistics(2)
    Write-Host "SUCCESS: Document opened cleanly!"
    Write-Host "Page Count: $pages"
    $doc.Close([ref]$false)
} catch {
    Write-Host "WORD ERROR: " $_.Exception.Message
} finally {
    $word.Quit()
}
