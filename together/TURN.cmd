@echo off
powershell.exe -NoProfile -File "%~dp0TURN.ps1"
if errorlevel 1 pause
