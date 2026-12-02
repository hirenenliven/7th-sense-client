# Entry point of the client image: puts API_UPSTREAM into the nginx config, then runs nginx in the foreground.
$ErrorActionPreference = 'Stop'
$conf = (Get-Content C:\nginx\nginx.conf.template -Raw).Replace('${API_UPSTREAM}', $env:API_UPSTREAM)
Set-Content C:\nginx\conf\nginx.conf -Value $conf -Encoding Ascii
& C:\nginx\nginx.exe
exit $LASTEXITCODE
