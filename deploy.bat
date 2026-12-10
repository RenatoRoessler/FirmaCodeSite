@echo off
rem Deploy do site da FirmaCode no VPS da Hostinger: empacota o projeto, envia, faz o build de producao e reinicia o app.
rem Uso: deploy.bat   (precisa de tar, ssh e scp, que ja vem no Windows 11)
rem O site roda no pm2 como "firmacode-site", na porta 3002 (o GIPE usa a 3000 e o murel-site a 3001).

setlocal
set "SERVIDOR=root@187.41.96.17"
set "CHAVE=%USERPROFILE%\.ssh\id_rsa_pessoal"
set "DESTINO=/var/www/firmacode-site"
set "PACOTE=%TEMP%\firmacode-site-deploy.tgz"
set "SSH_OPCOES=-i "%CHAVE%" -o IdentitiesOnly=yes"

cd /d "%~dp0"

echo [1/4] Empacotando o projeto...
"%SystemRoot%\System32\tar.exe" --exclude=node_modules --exclude=.next --exclude=.git --exclude=.env* -czf "%PACOTE%" .
if errorlevel 1 goto erro

echo [2/4] Enviando para o servidor...
scp %SSH_OPCOES% "%PACOTE%" %SERVIDOR%:/tmp/firmacode-site-deploy.tgz
if errorlevel 1 goto erro

rem O .env.production so e criado na primeira vez: no servidor ele guarda SMTP_USER e SMTP_PASSWORD,
rem que o deploy nao envia nem apaga.
echo [3/4] Instalando dependencias e gerando o build de producao (leva alguns minutos)...
ssh %SSH_OPCOES% %SERVIDOR% "set -e; mkdir -p %DESTINO% && rm -rf %DESTINO%/src && tar -xzf /tmp/firmacode-site-deploy.tgz -C %DESTINO% && rm /tmp/firmacode-site-deploy.tgz && cd %DESTINO% && ([ -f .env.production ] || printf 'SMTP_USER=contato@firmacode.com.br\nSMTP_PASSWORD=\nSMTP_HOST=smtppro.zoho.com\nSMTP_PORT=465\nCONTATO_DESTINO=contato@firmacode.com.br\n' > .env.production) && chmod 600 .env.production && npm ci && npm run build"
if errorlevel 1 goto erro

echo [4/4] Reiniciando o app...
ssh %SSH_OPCOES% %SERVIDOR% "cd %DESTINO% && ((pm2 describe firmacode-site >/dev/null 2>&1 && pm2 restart firmacode-site --update-env) || pm2 start npm --name firmacode-site --cwd %DESTINO% -- start -- -p 3002 -H 127.0.0.1) && pm2 save && sleep 4 && curl -s -o /dev/null -w 'status do site: %%{http_code}\n' http://127.0.0.1:3002/"
if errorlevel 1 goto erro

del "%PACOTE%" >nul 2>&1
echo.
echo Deploy concluido: https://firmacode.com.br
exit /b 0

:erro
echo.
echo [erro] O deploy falhou. Veja a mensagem acima e rode o script de novo depois de corrigir.
del "%PACOTE%" >nul 2>&1
exit /b 1
