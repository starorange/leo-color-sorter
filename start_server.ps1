# Simple PowerShell HTTP Server
$port = 8000
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

Write-Host "Server started, visit http://localhost:$port to view the website"
Write-Host "Press Ctrl+C to stop the server"

# Handle requests
while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        # Get file path
        $filePath = Join-Path -Path (Get-Location).Path -ChildPath ($request.Url.LocalPath.TrimStart('/'))

        # If directory, try to serve index.html
        if (Test-Path -Path $filePath -PathType Container) {
            $filePath = Join-Path -Path $filePath -ChildPath 'index.html'
        }

        # Check if file exists
        if (Test-Path -Path $filePath -PathType Leaf) {
            # Read file content
            $content = Get-Content -Path $filePath -Raw
            $buffer = [System.Text.Encoding]::UTF8.GetBytes($content)

            # Set response headers
            $response.ContentLength64 = $buffer.Length

            # Set content type
            $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
            switch ($extension) {
                '.html' { $response.ContentType = 'text/html' }
                '.css' { $response.ContentType = 'text/css' }
                '.js' { $response.ContentType = 'application/javascript' }
                '.json' { $response.ContentType = 'application/json' }
                '.png' { $response.ContentType = 'image/png' }
                '.jpg' { $response.ContentType = 'image/jpeg' }
                '.gif' { $response.ContentType = 'image/gif' }
                '.svg' { $response.ContentType = 'image/svg+xml' }
                default { $response.ContentType = 'application/octet-stream' }
            }

            # Send response
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
        } else {
            # File not found, return 404
            $response.StatusCode = 404
            $buffer = [System.Text.Encoding]::UTF8.GetBytes('404 - File Not Found')
            $response.ContentLength64 = $buffer.Length
            $response.ContentType = 'text/plain'
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
        }

        # Close response
        $response.Close()
    } catch {
        Write-Host "Error: $_"
    }
}