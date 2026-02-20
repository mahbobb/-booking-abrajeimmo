#!/bin/bash
# ============================================================
# Script de déploiement — Abrajeimmo sur VPS Hostinger
# VPS IP : 77.37.74.228
# À exécuter en SSH : bash scripts/setup-vps.sh
# ============================================================

set -e

APP_DIR="/var/www/abrajeimmo"
DB_NAME="abrajeimmo_db"
DB_USER="abrajeimmo_user"
DB_PASS="AbrajeimmoPass2026!"   # ← Changez ce mot de passe

echo "🚀 Déploiement Abrajeimmo..."

# 1. Mise à jour système
echo "📦 Mise à jour du système..."
apt-get update -y && apt-get upgrade -y

# 2. Installation Node.js 20 LTS
echo "⬇️  Installation Node.js 20..."
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# 3. Installation PM2
echo "⬇️  Installation PM2..."
npm install -g pm2

# 4. Installation Nginx
echo "⬇️  Installation Nginx..."
apt-get install -y nginx

# 5. Installation MySQL
echo "⬇️  Installation MySQL..."
apt-get install -y mysql-server
mysql -e "CREATE DATABASE IF NOT EXISTS ${DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
mysql -e "CREATE USER IF NOT EXISTS '${DB_USER}'@'localhost' IDENTIFIED BY '${DB_PASS}';"
mysql -e "GRANT ALL PRIVILEGES ON ${DB_NAME}.* TO '${DB_USER}'@'localhost';"
mysql -e "FLUSH PRIVILEGES;"

# 6. Création du dossier app
echo "📁 Création du dossier /var/www/abrajeimmo..."
mkdir -p $APP_DIR

echo ""
echo "✅ Infrastructure prête !"
echo ""
echo "📋 PROCHAINES ÉTAPES :"
echo "  1. Uploadez vos fichiers dans : $APP_DIR"
echo "  2. Copiez .env.production vers $APP_DIR/.env"
echo "  3. Mettez à jour DATABASE_URL dans .env :"
echo "     DATABASE_URL=mysql://${DB_USER}:${DB_PASS}@localhost:3306/${DB_NAME}"
echo "  4. Lancez : cd $APP_DIR && npm install --production=false"
echo "  5. Lancez : npx prisma migrate deploy"
echo "  6. Lancez : npx prisma generate"
echo "  7. Lancez : npm run build"
echo "  8. Lancez : pm2 start ecosystem.config.js"
echo "  9. Configurez Nginx (voir ci-dessous)"
echo ""
