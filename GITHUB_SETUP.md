# GitHub'a Bağlama Kılavuzu

## 📋 Gereksinimler

- Git kurulu olmalı
- GitHub hesabı olmalı

Git kurulu mu kontrol edin:
```bash
git --version
```

Eğer kurulu değilse: https://git-scm.com/downloads

---

## 🚀 Adım Adım Kurulum

### 1️⃣ GitHub'da Yeni Repository Oluşturun

1. **https://github.com** adresine gidin
2. Sağ üstten **"+" → "New repository"** tıklayın
3. **Repository adı girin** (örn: `cypress-e2e-tests`)
4. **Description** (opsiyonel): `Cypress E2E test suite with TypeScript`
5. **Public** veya **Private** seçin
6. ⚠️ **"Initialize this repository with a README"** KUTUYUNU BOŞ BIRAKIN
7. **"Add .gitignore"** seçmeyin
8. **"Choose a license"** opsiyoneldir
9. **"Create repository"** tıklayın

### 2️⃣ Git Repository'yi İlk Kez Başlatın

Projenizin olduğu klasörde terminal açın:

```bash
cd C:\Users\aliva\Desktop\efff

# Git'i başlat
git init

# Tüm dosyaları ekle
git add .

# İlk commit yap
git commit -m "Initial commit: Cypress E2E test suite"
```

### 3️⃣ GitHub Repository'sine Bağlayın

GitHub'da oluşturduğunuz repository'nin URL'sini kopyalayın:
- Repository sayfasında yeşil **"Code"** butonuna tıklayın
- URL'yi kopyalayın (örn: `https://github.com/KULLANICI-ADI/REPO-ADI.git`)

Terminal'de şu komutları çalıştırın:

```bash
# Remote ekle
git remote add origin https://github.com/KULLANICI-ADI/REPO-ADI.git

# Ana branch'i ayarla
git branch -M main

# GitHub'a push et
git push -u origin main
```

---

## 🔐 GitHub Kimlik Doğrulama

### Eğer "Authentication failed" hatası alırsanız:

#### Seçenek 1: Personal Access Token (Önerilen)

1. GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)**
2. **Generate new token (classic)** tıklayın
3. **Note:** `Cypress Project` yazın
4. **Expiration:** 90 days (istediğiniz süre)
5. **Scopes:** `repo` seçin (tüm repo işlemleri için)
6. **Generate token** tıklayın
7. Token'ı kopyalayın (bir daha gösterilmeyecek!)

8. Push yaparken kullanın:
   ```bash
   git push -u origin main
   # Username: GitHub kullanıcı adınız
   # Password: Token'ı yapıştırın
   ```

#### Seçenek 2: GitHub CLI

```bash
# GitHub CLI kurun
# Windows: winget install GitHub.cli
# veya: https://cli.github.com/

# Login olun
gh auth login

# Mevcut repo'ya bağlayın (otomatik remote ekler)
gh repo set-default owner/repo
```

#### Seçenek 3: GitHub Desktop

1. **https://desktop.github.com/** indirin
2. GitHub hesabınızla giriş yapın
3. **File → Add Local Repository** seçin
4. Projenizin klasörünü seçin
5. **Publish repository** tıklayın

---

## 🔄 Güncellemeleri GitHub'a Gönderme

Dosyalarda değişiklik yaptığınızda:

```bash
# Değişen dosyaları kontrol edin
git status

# Tüm değişiklikleri ekle
git add .

# Commit yap
git commit -m "Test senaryolarına yeni özellikler eklendi"

# GitHub'a gönder
git push
```

---

## 👥 Başkasının Bilgisayarında Çalıştırma

### GitHub'dan Projeyi İndir

```bash
# Clone et
git clone https://github.com/KULLANICI-ADI/REPO-ADI.git

# Klasöre gir
cd REPO-ADI

# Node modüllerini kur
npm install

# Testleri çalıştır
npm run cy:open
```

---

## 🔧 Yaygın Git Komutları

```bash
# Durumu kontrol et
git status

# Değişiklikleri göster
git diff

# Commit geçmişi
git log --oneline

# Branch'leri göster
git branch

# Yeni branch oluştur
git checkout -b feature/yeni-ozellik

# Ana branch'e dön
git checkout main

# GitHub'dan en son değişiklikleri çek
git pull
```

---

## ⚠️ Troubleshooting

### Problem: "Remote origin already exists"

**Çözüm:**
```bash
# Önce mevcut remote'u sil
git remote remove origin

# Tekrar ekle
git remote add origin https://github.com/KULLANICI-ADI/REPO-ADI.git
```

### Problem: "Updates were rejected"

**Çözüm:**
```bash
# GitHub'dan değişiklikleri çek
git pull origin main --rebase

# Tekrar push et
git push
```

### Problem: "Permission denied (publickey)"

**Çözüm:** Personal Access Token kullanın (yukarıda Seçenek 1)

---

## 🎯 Hızlı Başlangıç (Tek Komut)

```bash
# 1. Git başlat
git init

# 2. Dosyaları ekle
git add .

# 3. Commit yap
git commit -m "Initial commit"

# 4. GitHub'dan repo URL'sini aldıktan sonra:
git remote add origin https://github.com/KULLANICI-ADI/REPO-ADI.git

# 5. Push et
git push -u origin main
```

---

## 📚 Kaynaklar

- [Git İndirme](https://git-scm.com/downloads)
- [GitHub Desktop](https://desktop.github.com/)
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)
- [Personal Access Tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token)
