@echo off
title ENIGMAX - servidor local (teste no celular)
cd /d "%~dp0"
echo ============================================================
echo   ENIGMAX local - teste no celular
echo ============================================================
powershell -NoProfile -Command "$ip=(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notmatch '^(127\.|169\.254\.)' } | Select-Object -First 1 -ExpandProperty IPAddress); Write-Host ('  No celular (mesmo Wi-Fi), acesse:  http://' + $ip + ':8132') -ForegroundColor Green; Write-Host '  Nao use localhost no celular: la e o proprio celular.'; Write-Host ''"
echo   Servidor rodando... feche esta janela ou Ctrl+C para parar.
echo ============================================================
python -m http.server 8132 --bind 0.0.0.0
echo.
echo Servidor encerrado. Se der erro de porta em uso, outro servidor ja esta na 8132.
pause
