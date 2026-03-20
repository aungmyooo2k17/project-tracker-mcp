# 🍎 macOS Setup Guide

Run Project Tracker on macOS with launchd (auto-start services) and Homebrew.

## What is LaunchD?

**LaunchD** is macOS's equivalent to systemd on Linux. It:
- ✅ Auto-starts services on login
- ✅ Auto-restarts if service crashes
- ✅ Centralized logging
- ✅ Works in user's home directory (no sudo needed)

---

## Prerequisites

### 1. Install Homebrew (if not already installed)

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### 2. Install Node.js via Homebrew

```bash
brew install node
```

### 3. Verify Node Installation

```bash
node --version  # Should show v18+ or later
npm --version   # Should show 8.0+
```

---

## Installation (One-Time Setup)

### Step 1: Install Dependencies

```bash
cd /Users/techfreshcars/personal-project/project-tracker

# Install all dependencies
npm install --prefix server
npm install --prefix client
npm install --prefix mcp-server
```

### Step 2: Build Frontend

```bash
npm run build --prefix client
```

This creates optimized production files in `client/dist/`.

### Step 3: Install LaunchD Services

```bash
chmod +x macos/install-launchd.sh
./macos/install-launchd.sh
```

**What it does**:
- ✅ Creates `~/.project-tracker` directory for logs
- ✅ Copies plist files to `~/Library/LaunchAgents/`
- ✅ Sets up auto-start configuration

### Step 4: Load Services

```bash
# Load backend service
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist

# Load frontend service
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist

# Verify loaded
launchctl list | grep projecttracker
```

---

## Quick Commands

### Start Services

Services auto-start on login. To manually start:

```bash
# Load (start) backend
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist

# Load (start) frontend
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

### Stop Services

```bash
# Unload (stop) backend
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist

# Unload (stop) frontend
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist
```

### Check Status

```bash
# List running services
launchctl list | grep projecttracker

# Expected output shows two entries with label names
```

### View Logs

```bash
# Real-time backend logs
tail -f ~/.project-tracker/backend.log

# Real-time frontend logs
tail -f ~/.project-tracker/frontend.log

# Backend errors
tail -f ~/.project-tracker/backend-error.log

# Frontend errors
tail -f ~/.project-tracker/frontend-error.log
```

### Restart Services

```bash
# Unload and reload (restart) backend
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist

# Same for frontend
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

---

## Ports & Access

| Service | Port | URL |
|---------|------|-----|
| Backend API | 5010 | `http://localhost:5010/api` |
| Frontend UI | 5011 | `http://localhost:5011` |

---

## LaunchD Command Reference

### Loading/Unloading

```bash
# Load (start) a service
launchctl load ~/Library/LaunchAgents/com.projecttracker.backend.plist

# Unload (stop) a service
launchctl unload ~/Library/LaunchAgents/com.projecttracker.backend.plist

# Check if loaded
launchctl list | grep projecttracker
```

### Service Information

```bash
# List all user services
launchctl list

# List services matching pattern
launchctl list | grep projecttracker

# Show detailed info about service
launchctl list com.projecttracker.backend
```

### Debugging

```bash
# Start service in foreground (useful for debugging)
launchctl start com.projecttracker.backend

# Stop service
launchctl stop com.projecttracker.backend

# Check logs
log stream --predicate 'eventMessage contains[cd] "projecttracker"'
```

---

## Daily Workflow

### Every Login (Automatic)

Services auto-start via launchd. No action needed.

```bash
# Just open browser and go to http://localhost:5011
```

### Check Services Running

```bash
launchctl list | grep projecttracker
```

Should show:
```
123  0  com.projecttracker.backend
124  0  com.projecttracker.frontend
```

(Numbers on left are PIDs, 0 on right means no errors)

### View Live Logs

```bash
# Terminal 1: Backend logs
tail -f ~/.project-tracker/backend.log

# Terminal 2: Frontend logs
tail -f ~/.project-tracker/frontend.log

# Or use new macOS log command
log stream --level debug --predicate 'process == "node"'
```

### Make Code Changes

**For frontend changes**:
```bash
# Edit code, rebuild, restart
npm run build --prefix client
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

**For backend changes**:
```bash
# Edit code, restart
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
```

### Stop Services

```bash
# Stop both
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist
```

---

## Troubleshooting

### Services Not Starting

```bash
# Check if they're loaded
launchctl list | grep projecttracker

# If not showing, load them
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

### Port Already in Use

Find and kill process:

```bash
# Find what's using port 5010
lsof -i :5010

# Kill the process (replace PID with actual number)
kill -9 <PID>
```

### Services Crashing

Check logs:

```bash
cat ~/.project-tracker/backend-error.log
cat ~/.project-tracker/frontend-error.log

# Or tail in real-time
tail -f ~/.project-tracker/backend-error.log
```

**Common issues**:
- ❌ Node not found → Check `which node` and verify path in plist
- ❌ Frontend not built → Run `npm run build --prefix client`
- ❌ Port in use → Kill other process on port 5010/5011

### Frontend Shows 404

```bash
# Rebuild frontend
npm run build --prefix client

# Restart frontend service
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

### Can't Connect to Backend

```bash
# Check if backend is running
launchctl list | grep project-tracker-backend

# Check if port 5010 is listening
lsof -i :5010

# View backend logs
cat ~/.project-tracker/backend-error.log
```

### Can't Find Logs

Logs are stored in `~/.project-tracker/`:

```bash
# List log files
ls -la ~/.project-tracker/

# View all logs
cat ~/.project-tracker/*.log
```

---

## Uninstall (Remove Services)

If you want to completely remove the services:

```bash
# Unload services
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist

# Remove plist files
rm ~/Library/LaunchAgents/project-tracker-backend.plist
rm ~/Library/LaunchAgents/project-tracker-frontend.plist

# Remove logs (optional)
rm -rf ~/.project-tracker/
```

---

## Disable Auto-Start on Login

If you want services installed but not auto-starting:

Edit the plist files and change:

```xml
<key>RunAtLoad</key>
<false/>   <!-- Was true, now false -->
```

Then reload:

```bash
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
```

---

## Environment Variables in LaunchD

Plist files use `EnvironmentVariables` dict:

```xml
<key>EnvironmentVariables</key>
<dict>
    <key>PORT</key>
    <string>5010</string>
    <key>NODE_ENV</key>
    <string>production</string>
</dict>
```

To change, edit plist file and reload services.

---

## Logs Directory

All logs stored in: `~/.project-tracker/`

| File | Purpose |
|------|---------|
| `backend.log` | Backend stdout |
| `backend-error.log` | Backend errors |
| `frontend.log` | Frontend stdout |
| `frontend-error.log` | Frontend errors |

View with:

```bash
tail -f ~/.project-tracker/backend.log
tail -f ~/.project-tracker/frontend.log
cat ~/.project-tracker/backend-error.log
```

---

## Using Homebrew Services (Alternative)

If you prefer Homebrew's service management:

```bash
# Install via Homebrew (creates service automatically)
brew tap projecttracker/tap
brew install projecttracker

# Manage with brew
brew services start projecttracker
brew services stop projecttracker
brew services restart projecttracker
```

**Note**: This requires creating a Homebrew tap. For now, use launchd directly.

---

## LaunchD vs SystemD Comparison

| Feature | LaunchD (macOS) | SystemD (Linux) |
|---------|---|---|
| Config format | XML plist | INI |
| Config location | `~/Library/LaunchAgents` | `/etc/systemd/system` |
| Load command | `launchctl load` | `systemctl start` |
| Auto-start | `RunAtLoad` | `[Install] WantedBy` |
| Logging | `.log` files | `journalctl` |
| Requires sudo | No (for user agents) | Yes |

---

## Quick Cheat Sheet

```bash
# Install (one-time)
npm install --prefix server
npm install --prefix client
npm run build --prefix client
./macos/install-launchd.sh
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist

# Check status
launchctl list | grep projecttracker

# View logs
tail -f ~/.project-tracker/backend.log
tail -f ~/.project-tracker/frontend.log

# Restart
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist

# Stop
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist

# Access
# http://localhost:5011
```

---

## Next Steps

1. **Install Homebrew + Node**: `brew install node`
2. **Install dependencies**: `npm install --prefix server && npm install --prefix client`
3. **Build frontend**: `npm run build --prefix client`
4. **Install services**: `./macos/install-launchd.sh`
5. **Load services**: `launchctl load ~/Library/LaunchAgents/project-tracker-*.plist`
6. **Access app**: `http://localhost:5011`

---

**Your Project Tracker is now running on macOS with auto-start! 🍎🚀**

See [MACOS_QUICK_REFERENCE.md](MACOS_QUICK_REFERENCE.md) for daily commands.
