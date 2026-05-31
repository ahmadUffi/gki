#!/bin/sh
set -e

if [ "$DB_CONNECTION" = "mysql" ]; then
    echo "Waiting for MySQL at ${DB_HOST}:${DB_PORT:-3306}..."
    until php -r "\$host=getenv('DB_HOST'); \$port=(int) (getenv('DB_PORT') ?: 3306); exit(@fsockopen(\$host, \$port) ? 0 : 1);"; do
        sleep 2
    done
fi

mkdir -p storage/app/public storage/framework/cache storage/framework/sessions storage/framework/views storage/logs bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache

php artisan storage:link || true
php artisan migrate --force
php artisan config:cache
php artisan view:cache

exec "$@"
