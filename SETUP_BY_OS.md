# 🖥️ Setup by Operating System

Choose your OS and follow the guide for your platform.

---

## 🍎 macOS (Intel & Apple Silicon)

### Quick Setup (5 Minutes)

```bash
# 1. Install Node via Homebrew
brew install node

# 2. Navigate to project
cd /Users/techfreshcars/personal-project/project-tracker

# 3. Install dependencies
npm install --prefix server
npm install --prefix client

# 4. Build frontend
npm run build --prefix client

# 5. Install and load services
chmod +x macos/install-launchd.sh
./macos/install-launchd.sh

launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist

# 6. Open browser
open http://localhost:5011
```

### Daily Usage

```bash
# Check services are running
launchctl list | grep projecttracker

# View logs
tail -f ~/.project-tracker/backend.log
tail -f ~/.project-tracker/frontend.log

# Restart service
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
```

### Full Guide
→ **[MACOS_SETUP.md](MACOS_SETUP.md)**

### Quick Reference
→ **[MACOS_QUICK_REFERENCE.md](MACOS_QUICK_REFERENCE.md)**

---

## 🐧 Linux (Ubuntu, Debian, CentOS, etc.)

### Quick Setup (5 Minutes)

```bash
# 1. Navigate to project
cd /Users/techfreshcars/personal-project/project-tracker

# 2. Install dependencies
npm install --prefix server
npm install --prefix client

# 3. Build frontend
npm run build --prefix client

# 4. Install services (requires sudo)
cd systemd
sudo ./install.sh

# 5. Enable and start
sudo systemctl enable project-tracker-backend project-tracker-frontend
sudo systemctl start project-tracker-backend project-tracker-frontend

# 6. Open browser
# http://localhost:5011
```

### Daily Usage

```bash
# Check status
systemctl status project-tracker-backend project-tracker-frontend

# View logs
journalctl -u project-tracker-backend -f
journalctl -u project-tracker-frontend -f

# Restart
sudo systemctl restart project-tracker-backend
```

### Full Guide
→ **[SYSTEMD_SETUP.md](SYSTEMD_SETUP.md)**

### Quick Reference
→ **[SYSTEMD_QUICK_REFERENCE.md](SYSTEMD_QUICK_REFERENCE.md)**

---

## 🪟 Windows (WSL2 - Windows Subsystem for Linux)

### Quick Setup (5 Minutes)

Windows users should use **WSL2** (Windows Subsystem for Linux 2):

```bash
# 1. Install WSL2 (if not already installed)
# Open PowerShell as Admin and run:
# wsl --install

# 2. Open WSL terminal
wsl

# 3. Navigate to project (WSL path)
cd /mnt/c/Users/YourUsername/path/to/project-tracker

# 4. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 5. Follow Linux setup above
npm install --prefix server
npm install --prefix client
npm run build --prefix client
cd systemd
sudo ./install.sh
sudo systemctl enable project-tracker-backend project-tracker-frontend
sudo systemctl start project-tracker-backend project-tracker-frontend
```

### Access from Windows

In Windows browser, go to: `http://localhost:5011`

### Full Guide
→ **[SYSTEMD_SETUP.md](SYSTEMD_SETUP.md)** (use Linux instructions in WSL)

---

## 🔄 Comparison by OS

| OS | Service Manager | Config | Command |
|---|---|---|---|
| **macOS** | launchd | plist (XML) | `launchctl load/unload` |
| **Linux** | systemd | service (INI) | `systemctl start/stop` |
| **Windows (WSL2)** | systemd | service (INI) | `systemctl start/stop` |

---

## ⚠️ Troubleshooting by OS

### macOS Issues

```bash
# Services not loading?
launchctl list | grep projecttracker

# Reload
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist

# Check logs
cat ~/.project-tracker/backend-error.log
```

### Linux Issues

```bash
# Services not starting?
systemctl status project-tracker-backend

# Check logs
journalctl -u project-tracker-backend -n 50

# Reload
sudo systemctl daemon-reload
sudo systemctl restart project-tracker-backend
```

### Windows (WSL2) Issues

```bash
# Same as Linux - use WSL terminal
systemctl status project-tracker-backend
journalctl -u project-tracker-backend -f
```

---

## 🚀 All Platforms

### Common Steps

```bash
# 1. Install dependencies
npm install --prefix server
npm install --prefix client

# 2. Build frontend
npm run build --prefix client

# 3. MCP Server (optional, for Claude Code)
npm install --prefix mcp-server
```

### Development Mode (All Platforms)

```bash
# Terminal 1: Backend
npm run dev --prefix server

# Terminal 2: Frontend
npm run dev --prefix client

# Access: http://localhost:5011
```

### Production Mode

**macOS**:
```bash
./macos/install-launchd.sh
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

**Linux/WSL2**:
```bash
cd systemd && sudo ./install.sh
sudo systemctl enable project-tracker-backend project-tracker-frontend
sudo systemctl start project-tracker-backend project-tracker-frontend
```

---

## 🎯 Choose Your Path

**I'm on macOS:**
→ [MACOS_SETUP.md](MACOS_SETUP.md) + [MACOS_QUICK_REFERENCE.md](MACOS_QUICK_REFERENCE.md)

**I'm on Linux (Ubuntu/Debian/CentOS):**
→ [SYSTEMD_SETUP.md](SYSTEMD_SETUP.md) + [SYSTEMD_QUICK_REFERENCE.md](SYSTEMD_QUICK_REFERENCE.md)

**I'm on Windows (WSL2):**
→ [SYSTEMD_SETUP.md](SYSTEMD_SETUP.md) (follow Linux instructions)

**I want to know about both:**
→ [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

---

## 📊 Ports (All Platforms)

| Service | Port |
|---------|------|
| Backend API | `5010` |
| Frontend UI | `5011` |

**Access**: `http://localhost:5011`

---

## 💾 Logs Location

| OS | Location |
|---|---|
| macOS | `~/.project-tracker/*.log` |
| Linux | `journalctl -u project-tracker-*` |
| WSL2 | `journalctl -u project-tracker-*` |

---

## ✅ Verification (All Platforms)

After setup, verify everything works:

```bash
# 1. Check services are running
# macOS: launchctl list | grep projecttracker
# Linux: systemctl status project-tracker-*

# 2. Check ports are listening
lsof -i :5010
lsof -i :5011

# 3. Test API
curl http://localhost:5010/api/projects

# 4. Open browser
# http://localhost:5011
```

---

**Pick your OS guide above and get started! 🚀**
