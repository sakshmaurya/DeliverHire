#!/bin/bash
set -e

cd /var/www/html

if [ ! -f .env ]; then
    cp .env.example .env
fi

if [ -z "$APP_KEY" ] || [ "$APP_KEY" = "base64:" ]; then
    php artisan key:generate --force
fi

if [ "$DB_CONNECTION" = "sqlite" ]; then
    touch database/database.sqlite
    php artisan migrate --force
    php artisan db:seed --force
else
    php artisan migrate --force
fi

php artisan config:cache
php artisan route:cache

chown -R www-data:www-data database storage bootstrap/cache
chmod -R 775 database storage bootstrap/cache

exec /usr/bin/supervisord -c /etc/supervisor/conf.d/supervisord.conf
