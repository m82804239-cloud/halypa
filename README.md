# HALYPA - Spotify Clone

HALYPA, Türkmen/Türk arayüzüne sahip bir Spotify klonudur.

## Özellikler

- 🎵 Müzik çalma listesi
- 🎤 Artist profilleri
- 🎬 Video içerikleri
- 📱 Uygulamalar bölümü
- 🎵 Beat/Mix müzikler
- 👥 Kullanıcı yönetimi
- ⚙️ Admin paneli
- 🔐 Kullanıcı kabul sistemi

## Teknolojiler

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Prisma ORM
- SQLite

## Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Veritabanını oluştur
npx prisma db push

# Geliştirme sunucusunu başlat
npm run dev
```

## GitHub'a Yükleme

### Yöntem 1: GitHub CLI ile

```bash
# GitHub'a giriş yap
gh auth login

# Repository oluştur ve yükle
gh repo create HALYPAorg/halypa --public --source=. --push
```

### Yöntem 2: Personal Access Token ile

1. GitHub'da Personal Access Token oluştur:
   - https://github.com/settings/tokens
   - "Generate new token (classic)"
   - "repo" yetkisi ver

2. Token ile push yap:
```bash
# Token'ı ortam değişkeni olarak ayarla
export GH_TOKEN=your_token_here

# GitHub CLI ile giriş yap
echo $GH_TOKEN | gh auth login --with-token

# Push yap
git push -u origin master
```

3. Veya script kullan:
```bash
node scripts/push-to-github.mjs YOUR_TOKEN
```

### Yöntem 3: HTTPS ile Token Kullanarak

```bash
# Remote URL'i token ile ayarla
git remote set-url origin https://x-access-token:YOUR_TOKEN@github.com/HALYPAorg/halypa.git

# Push yap
git push -u origin master --force

# Token'ı kaldır (güvenlik için)
git remote set-url origin https://github.com/HALYPAorg/halypa.git
```

## Proje Yapısı

```
halypa/
├── src/
│   ├── app/              # Next.js App Router
│   ├── components/       # React bileşenleri
│   │   └── spotify/      # Spotify UI bileşenleri
│   └── lib/              # Yardımcı kütüphaneler
├── prisma/               # Veritabanı şeması
├── public/               # Statik dosyalar
└── scripts/              # Yardımcı scriptler
```

## Admin Paneli

Admin paneline erişmek için:
1. Giriş yap
2. Sağ üst köşedeki admin butonuna tıkla
3. Admin panelinde şu işlemleri yapabilirsin:
   - Kullanıcıları kabul/reddet
   - İçerik ekle/düzenle/sil
   - Şarkı, albüm, beat, video, uygulama yönetimi
   - Artist ve duel yönetimi
   - Sosyal media ve hizmetler yönetimi

## Lisans

MIT License
