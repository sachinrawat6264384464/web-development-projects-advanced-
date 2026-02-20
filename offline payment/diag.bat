@echo off
echo DIAGNOSTIC START > diag.txt
echo Python Version: >> diag.txt
python --version >> diag.txt 2>&1
echo Django Version: >> diag.txt
python -m django --version >> diag.txt 2>&1

if exist backend_test rmdir /s /q backend_test
mkdir backend_test
cd backend_test
echo Attempting startproject... >> ..\diag.txt
python -m django startproject backendtest . >> ..\diag.txt 2>&1
if %errorlevel% neq 0 (
    echo STARTPROJECT FAILED >> ..\diag.txt
) else (
    echo STARTPROJECT SUCCESS >> ..\diag.txt
)
cd ..
echo DIAGNOSTIC END >> diag.txt
