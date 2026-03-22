#!/usr/bin/env node
/**
 * HALYPA - GitHub Upload Script
 * Bu script HALYPA projesini GitHub'a yüklemek için kullanılır
 * 
 * Kullanım: node push-to-github.mjs YOUR_GITHUB_TOKEN
 */

import { execSync } from 'child_process';
import { exit } from 'process';

const token = process.argv[2];

if (!token) {
  console.log('Hata: GitHub Personal Access Token gerekli!');
  console.log('');
  console.log('Kullanım: node push-to-github.mjs YOUR_GITHUB_TOKEN');
  console.log('');
  console.log('GitHub Personal Access Token oluşturmak için:');
  console.log('1. https://github.com/settings/tokens sayfasına gidin');
  console.log('2. "Generate new token (classic)" seçeneğine tıklayın');
  console.log('3. Token\'a "repo" yetkisi verin');
  console.log('4. Token\'ı kopyalayın ve bu scriptte kullanın');
  exit(1);
}

const repoUrl = `https://x-access-token:${token}@github.com/HALYPAorg/halypa.git`;

console.log('HALYPA GitHub\'a yükleniyor...');
console.log('');

try {
  // Remote URL'i token ile güncelle
  execSync(`git remote set-url origin "${repoUrl}"`, { stdio: 'inherit' });
  
  // Tüm değişiklikleri ekle
  execSync('git add -A', { stdio: 'inherit' });
  
  // Commit yap
  try {
    execSync('git diff --staged --quiet');
    console.log('Yeni değişiklik yok.');
  } catch {
    execSync('git commit -m "Update HALYPA project"', { stdio: 'inherit' });
    console.log('Değişiklikler commit edildi.');
  }
  
  // GitHub'a push yap
  console.log('GitHub\'a push yapılıyor...');
  execSync('git push -u origin master --force', { stdio: 'inherit' });
  
  console.log('');
  console.log('✅ Başarılı! HALYPA GitHub\'a yüklendi.');
  console.log('🌐 https://github.com/HALYPAorg/halypa');
} catch (error) {
  console.log('');
  console.log('❌ Push başarısız oldu. Token\'ı kontrol edin.');
  console.error(error.message);
} finally {
  // Token'ı URL'den kaldır (güvenlik için)
  execSync('git remote set-url origin https://github.com/HALYPAorg/halypa.git', { stdio: 'inherit' });
}
