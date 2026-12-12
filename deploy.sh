#!/usr/bin/env bash
set -euo pipefail

SERVER="root@212.193.164.230"
REMOTE_DIR="/root/baltex"
ARCHIVE="build.tar.gz"

echo "1/4. Собираем продакшен-версию на Mac..."
npm run build

echo "2/4. Упаковываем сборку без лишних метаданных macOS..."
COPYFILE_DISABLE=1 tar -czf "$ARCHIVE" .next/standalone .next/static public

echo "3/4. Отправляем архив на сервер ($SERVER)..."
scp "$ARCHIVE" "$SERVER:$REMOTE_DIR/"
rm -f "$ARCHIVE"

echo "4/4. Обновляем контейнер на сервере..."
ssh "$SERVER" "cd $REMOTE_DIR && tar -xzf $ARCHIVE && rm -f $ARCHIVE && CID=\$(docker ps -qf 'name=web') && docker cp .next/standalone/. \"\$CID\":/app/ && docker cp .next/static \"\$CID\":/app/.next/ && docker cp public/. \"\$CID\":/app/public/ && docker restart \"\$CID\" && rm -rf .next"

echo "Готово! Сайт https://baltexx.ru успешно обновлен."
