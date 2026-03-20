# 🚀 Deployment Guide - Linux & macOS

Complete guide for running Project Tracker on both Linux (systemd) and macOS (launchd).

## Choose Your Platform

### 🐧 Linux (systemd)

**For**: Ubuntu, Debian, CentOS, Fedora, etc.

See: [SYSTEMD_SETUP.md](SYSTEMD_SETUP.md) | [SYSTEMD_QUICK_REFERENCE.md](SYSTEMD_QUICK_REFERENCE.md)

```bash
sudo ./systemd/install.sh
sudo systemctl start project-tracker-backend project-tracker-frontend
```

---

### 🍎 macOS (launchd)

**For**: Mac computers (Intel or Apple Silicon)

See: [MACOS_SETUP.md](MACOS_SETUP.md) | [MACOS_QUICK_REFERENCE.md](MACOS_QUICK_REFERENCE.md)

```bash
./macos/install-launchd.sh
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

---

## Quick Comparison

| Feature | Linux (systemd) | macOS (launchd) |
|---------|---|---|
| **Config** | INI format | XML plist |
| **Location** | `/etc/systemd/system/` | `~/Library/LaunchAgents/` |
| **Start** | `systemctl start` | `launchctl load` |
| **Stop** | `systemctl stop` | `launchctl unload` |
| **Logs** | `journalctl -u` | `tail -f ~/.project-tracker/` |
| **Auto-start** | `systemctl enable` | Built-in (RunAtLoad) |
| **Requires sudo** | Yes | No (user agents) |

---

## Installation Overview

### Both Platforms: Common Steps

```bash
# 1. Install dependencies
npm install --prefix server
npm install --prefix client

# 2. Build frontend
npm run build --prefix client

# 3. Install dependencies for MCP (optional)
npm install --prefix mcp-server
```

### Linux Only

```bash
# 4. Install systemd services (requires sudo)
cd systemd
sudo ./install.sh

# 5. Enable and start
sudo systemctl enable project-tracker-backend project-tracker-frontend
sudo systemctl start project-tracker-backend project-tracker-frontend
```

### macOS Only

```bash
# 4. Install launchd services (no sudo needed)
chmod +x macos/install-launchd.sh
./macos/install-launchd.sh

# 5. Load services
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

---

## Daily Commands by Platform

### Linux (systemd)

```bash
# Check status
systemctl status project-tracker-backend project-tracker-frontend

# Start/Stop/Restart
sudo systemctl start project-tracker-backend project-tracker-frontend
sudo systemctl stop project-tracker-backend project-tracker-frontend
sudo systemctl restart project-tracker-backend project-tracker-frontend

# View logs
journalctl -u project-tracker-backend -f
journalctl -u project-tracker-frontend -f
```

### macOS (launchd)

```bash
# Check status
launchctl list | grep projecttracker

# Start/Stop/Restart (load/unload)
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist

# View logs
tail -f ~/.project-tracker/backend.log
tail -f ~/.project-tracker/frontend.log
```

---

## Ports & Access (Both Platforms)

| Service | Port | URL |
|---------|------|-----|
| Backend API | 5010 | `http://localhost:5010/api` |
| Frontend UI | 5011 | `http://localhost:5011` |

Access via: **http://localhost:5011**

---

## Development vs Production

### Development Mode (Both Platforms)

Hot reload, source maps, easier debugging.

```bash
# Terminal 1
npm run dev --prefix server

# Terminal 2
npm run dev --prefix client

# Access: http://localhost:5011
```

**When to use**: Active coding/development

### Production Mode (Both Platforms)

Pre-built files, optimized, auto-restart on failure.

```bash
# Build once
npm run build --prefix client

# Start via service manager
# Linux: sudo systemctl start project-tracker-backend project-tracker-frontend
# macOS: launchctl load ~/Library/LaunchAgents/project-tracker-*.plist

# Access: http://localhost:5011
```

**When to use**: Stable running, auto-start on boot, long-term use

---

## File Structure

```
project-tracker/
├── systemd/                          # Linux services
│   ├── project-tracker-backend.service
│   ├── project-tracker-frontend.service
│   └── install.sh
│
├── macos/                            # macOS services
│   ├── project-tracker-backend.plist
│   ├── project-tracker-frontend.plist
│   ├── install-launchd.sh
│   └── Brewfile
│
├── server/
│   ├── server.js (port 5010)
│   └── package.json
│
├── client/
│   ├── serve.js (production server)
│   ├── vite.config.js (port 5011)
│   └── package.json
│
├── SYSTEMD_SETUP.md                 # Linux guide
├── MACOS_SETUP.md                   # macOS guide
├── SYSTEMD_QUICK_REFERENCE.md       # Linux quick ref
├── MACOS_QUICK_REFERENCE.md         # macOS quick ref
└── DEPLOYMENT_GUIDE.md              # This file
```

---

## Troubleshooting

### Service Won't Start

**Linux**:
```bash
systemctl status project-tracker-backend
journalctl -u project-tracker-backend -n 50
```

**macOS**:
```bash
launchctl list | grep projecttracker
cat ~/.project-tracker/backend-error.log
```

### Port Already in Use

Both platforms:
```bash
# Find process on port 5010
lsof -i :5010

# Kill it
kill -9 <PID>
```

### Frontend Shows 404

```bash
# Rebuild and restart
npm run build --prefix client

# Linux
sudo systemctl restart project-tracker-frontend

# macOS
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

### Can't Connect to Backend

```bash
# Check if backend is running
# Linux: systemctl status project-tracker-backend
# macOS: launchctl list | grep project-tracker-backend

# Check port
lsof -i :5010

# View logs
# Linux: journalctl -u project-tracker-backend -f
# macOS: tail -f ~/.project-tracker/backend-error.log
```

---

## Logs & Monitoring

### Linux

```bash
# Real-time logs
journalctl -u project-tracker-backend -f
journalctl -u project-tracker-frontend -f

# Search logs
journalctl -u project-tracker-backend --since "1 hour ago"

# Last 50 lines
journalctl -u project-tracker-backend -n 50

# Export logs
journalctl -u project-tracker-backend > backend.log
```

### macOS

```bash
# Real-time logs
tail -f ~/.project-tracker/backend.log
tail -f ~/.project-tracker/frontend.log

# View all logs
ls -la ~/.project-tracker/

# Last 50 lines
tail -50 ~/.project-tracker/backend.log

# Search logs
grep "error" ~/.project-tracker/backend-error.log
```

---

## Auto-Start Configuration

### Linux

```bash
# Enable auto-start on boot
sudo systemctl enable project-tracker-backend
sudo systemctl enable project-tracker-frontend

# Check enabled
systemctl is-enabled project-tracker-backend

# Disable
sudo systemctl disable project-tracker-backend
```

### macOS

```bash
# Auto-start on login (already configured in plist)
# Services start automatically via RunAtLoad=true

# To disable auto-start, edit plist:
nano ~/Library/LaunchAgents/project-tracker-backend.plist
# Change <key>RunAtLoad</key><true/> to <false/>
# Then reload

launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
```

---

## Performance Optimization

### Both Platforms

1. **Build frontend with optimizations**:
   ```bash
   npm run build --prefix client
   ```

2. **Check Node.js version** (use LTS):
   ```bash
   node --version  # Should be v18+
   ```

3. **Monitor resource usage**:
   ```bash
   # Linux
   systemctl status project-tracker-backend

   # macOS
   ps aux | grep node
   ```

4. **Database**: Uses SQLite (local, optimized)

---

## Firewall & Security

### Linux

```bash
# Open ports in firewall
sudo ufw allow 5010/tcp
sudo ufw allow 5011/tcp

# Verify
sudo ufw status
```

### macOS

```bash
# Check if ports are listening
lsof -i :5010
lsof -i :5011

# Firewall (System Preferences → Security & Privacy → Firewall)
# Usually allows local traffic by default
```

---

## Uninstall

### Linux

```bash
sudo systemctl stop project-tracker-backend project-tracker-frontend
sudo systemctl disable project-tracker-backend project-tracker-frontend
sudo rm /etc/systemd/system/project-tracker-*.service
sudo systemctl daemon-reload
```

### macOS

```bash
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist
rm ~/Library/LaunchAgents/project-tracker-*.plist
rm -rf ~/.project-tracker/
```

---

## Next Steps

**Choose your platform**:

1. **Linux Users** → [SYSTEMD_SETUP.md](SYSTEMD_SETUP.md)
2. **macOS Users** → [MACOS_SETUP.md](MACOS_SETUP.md)
3. **Both** → See installation steps above

Then:
- Build frontend: `npm run build --prefix client`
- Install services: Platform-specific installer script
- Start services: Platform-specific start commands
- Access app: `http://localhost:5011`

---

## Summary

**Project Tracker supports both Linux and macOS deployment:**

- ✅ Linux: systemd service management
- ✅ macOS: launchd (via plist) management
- ✅ Both: Auto-start on boot, auto-restart on failure
- ✅ Both: Centralized logging
- ✅ Same ports: 5010 (API), 5011 (UI)

**Choose your platform guide above and follow the instructions!** 🚀
