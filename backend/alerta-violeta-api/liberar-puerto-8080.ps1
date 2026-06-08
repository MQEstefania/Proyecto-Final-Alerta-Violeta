# Libera el puerto 8080 terminando el proceso que lo usa (Windows)
$conexiones = Get-NetTCPConnection -LocalPort 8080 -State Listen -ErrorAction SilentlyContinue

if (-not $conexiones) {
    Write-Host "El puerto 8080 no esta en uso. Puedes iniciar Spring Boot." -ForegroundColor Green
    exit 0
}

foreach ($c in $conexiones) {
    $pid = $c.OwningProcess
    $proc = Get-Process -Id $pid -ErrorAction SilentlyContinue
    Write-Host "Puerto 8080 usado por PID $pid ($($proc.ProcessName))" -ForegroundColor Yellow
    Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
    Write-Host "Proceso $pid finalizado." -ForegroundColor Green
}

Write-Host "Listo. Ejecuta de nuevo AlertaVioletaApplication en IntelliJ." -ForegroundColor Cyan
