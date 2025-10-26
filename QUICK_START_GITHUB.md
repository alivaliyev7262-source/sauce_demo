# 🚀 GitHub'a Hızlı Başlangıç

## ⚡ 5 Adımda GitHub'a Yükle

### 1️⃣ Git Kullanıcı Bilgilerini Ayarla (İLK DEFA)

```bash
git config --global user.name "Adınız Soyadınız"
git config --global user.email "email@example.com"
```

**Örnek:**
```bash
git config --global user.name "Ahmet Yılmaz"
git config --global user.email "ahmet@example.com"
```

### 2️⃣ Projeyi Hazırla

```bash
# Dosyaları ekle
git add .

# İlk commit yap
git commit -m "Initial commit: Cypress E2E test suite"
```

### 3️⃣ GitHub'da Repository Oluştur

1. https://github.com → **"+" → "New repository"**
2. Repository adı: `cypress-e2e-tests` (istediğiniz adı yazın)
3. ⚠️ **"Initialize with README" KUTUYUNU BOŞ BIRAKIN**
4. **"Create repository"** tıklayın

### 4️⃣ Bağla ve Yükle

GitHub'dan repository URL'sini kopyalayın (örn: `https://github.com/KULLANICI-ADI/REPO-ADI.git`)

```bash
# Remote ekle
git remote add origin https://github.com/KULLANICI-ADI/REPO-ADI.git

# GitHub'a yükle
git push -u origin main
```

### 5️⃣ Kimlik Doğrulama

Eğer şifre sorarsa:
- **Username:** GitHub kullanıcı adınız
- **Password:** GitHub Personal Access Token (aşağıya bakın)

---

## 🔐 Personal Access Token Oluşturma

1. GitHub → **Settings** → **Developer settings**
2. **Personal access tokens** → **Tokens (classic)**
3. **Generate new token (classic)**
4. **Scopes:** `repo` seçin
5. **Generate token** → Token'ı kopyalayın

---

## ✅ Tamamlandı!

Artık projeniz GitHub'da: `https://github.com/KULLANICI-ADI/REPO-ADI`

---

## 📝 Sonraki Adımlar

Her değişiklikten sonra:
```bash
git add .
git commit -m "Açıklayıcı mesaj"
git push
```

---

Detaylı kılavuz için: [GITHUB_SETUP.md](./GITHUB_SETUP.md)
