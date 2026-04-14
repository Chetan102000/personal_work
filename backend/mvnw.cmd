@REM ----------------------------------------------------------------------------
@REM Maven Wrapper startup batch script, version 3.3.2
@REM ----------------------------------------------------------------------------
@echo off
setlocal

set MAVEN_PROJECTBASEDIR=%~dp0
if "%MAVEN_PROJECTBASEDIR:~-1%"=="\" set MAVEN_PROJECTBASEDIR=%MAVEN_PROJECTBASEDIR:~0,-1%

set WRAPPER_DIR=%MAVEN_PROJECTBASEDIR%\.mvn\wrapper
set WRAPPER_JAR=%WRAPPER_DIR%\maven-wrapper.jar
set WRAPPER_PROPERTIES=%WRAPPER_DIR%\maven-wrapper.properties

if not exist "%WRAPPER_JAR%" (
  echo Maven Wrapper jar missing. Downloading...
  "%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -Command ^
    "$p='%WRAPPER_JAR%'; $u=(Select-String -Path '%WRAPPER_PROPERTIES%' -Pattern '^wrapperUrl=').Line.Split('=')[1];" ^
    "New-Item -ItemType Directory -Force -Path (Split-Path $p) | Out-Null;" ^
    "Invoke-WebRequest -UseBasicParsing -Uri $u -OutFile $p"
)

set MAVEN_WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain
set JAVA_EXE=java

"%JAVA_EXE%" -classpath "%WRAPPER_JAR%" "-Dmaven.multiModuleProjectDirectory=%MAVEN_PROJECTBASEDIR%" %MAVEN_WRAPPER_LAUNCHER% %*

endlocal
