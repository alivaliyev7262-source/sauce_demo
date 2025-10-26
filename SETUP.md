# Setup Guide

## 📋 System Requirements

- **Node.js:** >= 18.0.0 (Recommended: 20.x LTS)
- **npm:** >= 9.0.0
- **Operating System:** Windows, macOS, or Linux

## 🔍 Check Your Node Version

```bash
node --version
npm --version
```

## 🚨 Troubleshooting Different Node Versions

### Problem: "Engine version mismatch" error

**Solution:** Install the correct Node version using one of these methods:

#### Option 1: Install Node Version Manager (Recommended)

**For Windows:**
```bash
# Install nvm-windows
# Download from: https://github.com/coreybutler/nvm-windows/releases

# Then install and use Node 20
nvm install 20
nvm use 20
```

**For macOS/Linux:**
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Then install and use Node 20
nvm install 20
nvm use 20
```

#### Option 2: Download Node.js Directly

1. Visit [nodejs.org](https://nodejs.org/)
2. Download Node 20.x LTS
3. Install the `.msi` (Windows) or `.pkg` (macOS)
4. Restart your terminal
5. Verify: `node --version` should show v20.x.x

#### Option 3: Use Docker (Advanced)

```bash
docker run -it -v $(pwd):/app -w /app node:20 bash
npm install
npm run cy:open
```

### Problem: Node version is too old (< 18)

**Error messages you might see:**
- `SyntaxError: Unexpected token`
- `ERR_MODULE_NOT_FOUND`
- `Error: Cannot find module`

**Fix:** Upgrade to Node 18+ using one of the options above.

## 📦 Installation Steps (For Your Friend)

1. **Clone or download the project**
   ```bash
   cd efff
   ```

2. **Check Node version**
   ```bash
   node --version  # Should show v18.x.x or higher
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Run tests**
   ```bash
   npm run cy:open
   ```

## 🔧 Common Issues

### Issue 1: npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json  # Linux/Mac
# OR
rmdir /s node_modules & del package-lock.json  # Windows

# Reinstall
npm install
```

### Issue 2: Cypress binary download fails

**Solution:**
```bash
# Clear Cypress cache
npx cypress cache clear

# Reinstall
npm install
```

### Issue 3: Permission errors (macOS/Linux)

**Solution:**
```bash
# Fix npm permissions
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules
```

### Issue 4: Path too long (Windows)

**Solution:**
1. Enable long paths in Windows:
   - Open PowerShell as Administrator
   - Run: `New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force`
   - Restart your computer

## ✅ Verify Installation

Run this command to verify everything is set up correctly:

```bash
npm run cy:open
```

Cypress UI should open. If it doesn't, check the error messages above.

## 🆘 Still Having Issues?

1. **Check Node version:** `node --version`
2. **Check npm version:** `npm --version`
3. **Clear everything and reinstall:**
   ```bash
   rm -rf node_modules package-lock.json
   npm cache clean --force
   npm install
   ```
4. **Check this project's requirements:**
   - Node >= 18.0.0
   - npm >= 9.0.0

## 📚 Additional Resources

- [Node.js Download](https://nodejs.org/)
- [nvm-windows (Node Version Manager for Windows)](https://github.com/coreybutler/nvm-windows)
- [nvm (Node Version Manager for Mac/Linux)](https://github.com/nvm-sh/nvm)
- [Cypress Installation Guide](https://docs.cypress.io/guides/getting-started/installing-cypress)

## 💡 Quick Reference

| Requirement | Minimum | Recommended |
|------------|---------|-------------|
| Node.js    | 18.x    | 20.x LTS    |
| npm        | 9.x     | 10.x        |
| OS         | Any     | Windows 10+, macOS 10.15+, Linux |
