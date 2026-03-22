#!/bin/bash
# HALYPA - GitHub Upload Script
# Bu script HALYPA projesini GitHub'a yüklemek için kullanılır

# Kullanım: ./push-to-github.sh YOUR_GITHUB_TOKEN

if [ -z "$1" ]; then
    echo "Hata: GitHub Personal Access Token gerekli!"
    echo ""
    echo "Kullanım: ./push-to-github.sh YOUR_GITHUB_TOKEN"
    echo ""
    echo "GitHub Personal Access Token oluşturmak için:"
    echo "1. https://github.com/settings/tokens sayfasına gidin"
    echo "2. 'Generate new token (classic)' seçeneğine tıklayın"
    echo "3. Token'a 'repo' yetkisi verin"
    echo "4. Token'ı kopyalayın ve bu scriptte kullanın"
    exit 1
fi

TOKEN=$1
REPO_URL="https://x-access-token:${TOKEN}@github.com/HALYPAorg/halypa.git"

echo "HALYPA GitHub'a yükleniyor..."
echo ""

# Remote URL'i token ile güncelle
git remote set-url origin "$REPO_URL"

# Tüm değişiklikleri ekle
git add -A

# Commit yap (eğer değişiklik varsa)
if git diff --staged --quiet; then
    echo "Yeni değişiklik yok."
else
    git commit -m "Update HALYPA project"
    echo "Değişiklikler commit edildi."
fi

# GitHub'a push yap
echo "GitHub'a push yapılıyor..."
git push -u origin master --force

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Başarılı! HALYPA GitHub'a yüklendi."
    echo "🌐 https://github.com/HALYPAorg/halypa"
else
    echo ""
    echo "❌ Push başarısız oldu. Token'ı kontrol edin."
fi

# Token'ı URL'den kaldır (güvenlik için)
git remote set-url origin https://github.com/HALYPAorg/halypa.git
