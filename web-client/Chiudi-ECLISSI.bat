@echo off
setlocal
set "PIDFILE=%TEMP%\eclissi-server.pid"
if exist "%PIDFILE%" (
  for /f %%P in (%PIDFILE%) do taskkill /PID %%P /T /F >nul 2>&1
  del "%PIDFILE%" >nul 2>&1
  echo Server ECLISSI arrestato.
) else (
  echo Il server ECLISSI non risulta attivo.
)
endlocal
