@echo off
cd /d "%~dp0"
echo Starting Gonit 7 Interactive (Class 7 Math)...
start "" "http://127.0.0.1:4176"
npm.cmd run preview -- --host 127.0.0.1 --port 4176
