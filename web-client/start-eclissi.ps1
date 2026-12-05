$ErrorActionPreference = "Stop"
$root = [System.IO.Path]::GetFullPath($PSScriptRoot)
$prefix = $root.TrimEnd([System.IO.Path]::DirectorySeparatorChar) + [System.IO.Path]::DirectorySeparatorChar
$port = 8765
$pidFile = Join-Path $env:TEMP "eclissi-server.pid"
Set-Content -Path $pidFile -Value $PID -Encoding ASCII
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "ECLISSI server attivo su http://localhost:$port/"
$mime = @{
  ".html"="text/html; charset=utf-8"; ".css"="text/css; charset=utf-8"
  ".js"="text/javascript; charset=utf-8"; ".json"="application/json; charset=utf-8"
  ".webmanifest"="application/manifest+json"; ".svg"="image/svg+xml"
  ".png"="image/png"; ".ico"="image/x-icon"; ".txt"="text/plain; charset=utf-8"
}
try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    try {
      $relative = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart("/"))
      if ([string]::IsNullOrWhiteSpace($relative)) { $relative = "index.html" }
      $candidate = [System.IO.Path]::GetFullPath((Join-Path $root $relative))
      if (-not $candidate.StartsWith($prefix, [System.StringComparison]::OrdinalIgnoreCase) -and $candidate -ne (Join-Path $root "index.html")) {
        $context.Response.StatusCode = 403
        $bytes = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
      } elseif (-not (Test-Path -LiteralPath $candidate -PathType Leaf)) {
        $context.Response.StatusCode = 404
        $bytes = [System.Text.Encoding]::UTF8.GetBytes("Not found")
      } else {
        $extension = [System.IO.Path]::GetExtension($candidate).ToLowerInvariant()
        $context.Response.ContentType = if ($mime.ContainsKey($extension)) { $mime[$extension] } else { "application/octet-stream" }
        $context.Response.Headers["Cache-Control"] = "no-cache"
        $bytes = [System.IO.File]::ReadAllBytes($candidate)
        $context.Response.StatusCode = 200
      }
      $context.Response.ContentLength64 = $bytes.Length
      $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } catch {
      try { $context.Response.StatusCode = 500 } catch {}
    } finally {
      $context.Response.Close()
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
  Remove-Item -LiteralPath $pidFile -ErrorAction SilentlyContinue
}
