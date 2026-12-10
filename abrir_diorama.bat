@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
cd /d "%~dp0"

if not exist "dist\index.html" (
    echo [Aviso] Build dist\index.html nao encontrado.
    if exist "node_modules" (
        where npm >nul 2>&1
        if !errorlevel!==0 (
            echo Gerando build estatico com npm run build...
            call npm run build
        )
    )
    if not exist "dist\index.html" (
        echo [ERRO] dist\index.html ausente. Rode "npm install && npm run build" primeiro.
        pause
        exit /b 1
    )
)

set "BASE_PORT=8002"
set "MAX_PORT=8016"
set "APP_MARKER=Vale do Caf"
set "CHOSEN_PORT="
set "ALREADY_RUNNING=0"

for /L %%P in (%BASE_PORT%,1,%MAX_PORT%) do (
    if "!CHOSEN_PORT!"=="" (
        netstat -ano | findstr /R /C:":%%P .*LISTENING" >nul 2>&1
        if !errorlevel!==0 (
            curl.exe -s --max-time 1 "http://127.0.0.1:%%P/" 2>nul | findstr /I /C:"%APP_MARKER%" >nul 2>&1
            if !errorlevel!==0 (
                set "CHOSEN_PORT=%%P"
                set "ALREADY_RUNNING=1"
            ) else (
                echo [Info] Porta %%P ocupada por outro servico. Testando proxima...
            )
        ) else (
            set "CHOSEN_PORT=%%P"
        )
    )
)

if "%CHOSEN_PORT%"=="" (
    echo [ERRO] Nenhuma porta livre encontrada entre %BASE_PORT% e %MAX_PORT%.
    pause
    exit /b 1
)

set "URL=http://127.0.0.1:%CHOSEN_PORT%/"

if "%ALREADY_RUNNING%"=="1" (
    echo Diorama 3D ja ativo em %URL%. Abrindo nova aba no navegador...
    start "" "%URL%"
    exit /b 0
)

set "PY_CMD="
where python >nul 2>&1
if %errorlevel%==0 (
    set "PY_CMD=python"
) else (
    where py >nul 2>&1
    if %errorlevel%==0 set "PY_CMD=py -3"
)

if "%PY_CMD%"=="" (
    echo [ERRO] Python nao encontrado no PATH. Instale o Python 3 ou adicione ao PATH.
    pause
    exit /b 1
)

echo Iniciando Sitio Vale do Cafe 3D em %URL% ...
echo Feche esta janela ou pressione Ctrl+C para encerrar o servidor.
start "" /b cmd /c "ping -n 2 127.0.0.1 >nul && start %URL%"
%PY_CMD% -m http.server %CHOSEN_PORT% --bind 127.0.0.1 --directory dist
