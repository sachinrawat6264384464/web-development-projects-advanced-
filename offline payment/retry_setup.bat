@echo off
if exist backend rmdir /s /q backend
echo Running startproject...
python -m django startproject backend > django_out.txt 2> django_err.txt
echo Done startproject
