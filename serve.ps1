$ErrorActionPreference = 'Stop'
$root = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..')).TrimEnd('\') + '\'
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add('http://localhost:5500/')

function Test-PredictorAppServer {
    try {
        $request = [System.Net.HttpWebRequest]::Create('http://localhost:5500/')
        $request.Proxy = $null
        $request.Timeout = 1500
        $response = $request.GetResponse()
        try {
            $reader = [System.IO.StreamReader]::new($response.GetResponseStream())
            return $reader.ReadToEnd().Contains('<title>Predictor App</title>')
        } finally {
            $response.Close()
        }
    } catch [System.Net.WebException] {
        return $false
    }
}

Write-Output 'Starting Predictor App server'
if (Test-PredictorAppServer) {
    Write-Output 'Predictor App is running at http://localhost:5500/'
    exit 0
}

$listener.Start()
Write-Output 'Predictor App is running at http://localhost:5500/'

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart('/'))
        if ([string]::IsNullOrWhiteSpace($relativePath)) {
            $relativePath = 'index.html'
        }

        $filePath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($root, $relativePath))
        if (-not $filePath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase) -or
            -not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
            $context.Response.StatusCode = 404
            $body = [System.Text.Encoding]::UTF8.GetBytes('Not Found')
            $contentType = 'text/plain; charset=utf-8'
        } else {
            $context.Response.StatusCode = 200
            $body = [System.IO.File]::ReadAllBytes($filePath)
            $contentType = switch ([System.IO.Path]::GetExtension($filePath).ToLowerInvariant()) {
                '.html' { 'text/html; charset=utf-8' }
                '.js'   { 'application/javascript; charset=utf-8' }
                '.css'  { 'text/css; charset=utf-8' }
                '.svg'  { 'image/svg+xml' }
                default { 'application/octet-stream' }
            }
        }

        $context.Response.ContentType = $contentType
        $context.Response.ContentLength64 = $body.Length
        $context.Response.OutputStream.Write($body, 0, $body.Length)
        $context.Response.Close()
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
