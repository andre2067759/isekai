@echo off
setlocal
cd /d "%~dp0"
set "PIDFILE=%TEMP%\eclissi-server.pid"
if exist "%PIDFILE%" (
  for /f %%P in (%PIDFILE%) do (
    tasklist /FI "PID eq %%P" | find "%%P" >nul
    if not errorlevel 1 (
      start "" "http://localhost:8765/"
      exit /b 0
    )
  )
)
start "" /min powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "%~dp0start-eclissi.ps1"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8765/"
echo ECLISSI si sta aprendo nel browser.
echo Per installarlo come app, usa Chrome o Edge e scegli "Installa ECLISSI".
endlocal
