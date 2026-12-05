@echo off
cd /d "%~dp0"
echo Starting MCQ exam app... (close this window to stop)
python serve.py || py serve.py
pause
