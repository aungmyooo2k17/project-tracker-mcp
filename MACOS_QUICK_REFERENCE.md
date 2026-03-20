# 🍎 macOS Quick Reference

**One-liner cheat sheet for macOS LaunchD.**

## One-Time Setup

```bash
# 1. Install Node via Homebrew
brew install node

# 2. Install dependencies
npm install --prefix server
npm install --prefix client

# 3. Build frontend
npm run build --prefix client

# 4. Install services
chmod +x macos/install-launchd.sh
./macos/install-launchd.sh

# 5. Load services
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist

# 6. Verify
launchctl list | grep projecttracker
```

---

## Daily Usage

### Start Services

```bash
# Auto-starts on login. To manually start:
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

### Check Status

```bash
launchctl list | grep projecttracker
```

### Stop Services

```bash
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist
```

### Restart Services

**Quick restart (no rebuild):**
```bash
./macos/restart-launchd.sh
```

**Production restart (rebuild + restart):**
```bash
./macos/restart-prod.sh
```

**Manual restart:**
```bash
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist

launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist
```

### View Logs (Real-Time)

```bash
# Backend logs
tail -f ~/.project-tracker/backend.log

# Frontend logs
tail -f ~/.project-tracker/frontend.log

# Errors
tail -f ~/.project-tracker/backend-error.log
tail -f ~/.project-tracker/frontend-error.log
```

---

## Access

- **Frontend**: http://localhost:5011
- **Backend API**: http://localhost:5010/api

---

## Common Commands

| What You Want | Command |
|---|---|
| Start backend | `launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist` |
| Stop backend | `launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist` |
| Start frontend | `launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist` |
| Stop frontend | `launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist` |
| Check status | `launchctl list \| grep projecttracker` |
| Backend logs | `tail -f ~/.project-tracker/backend.log` |
| Frontend logs | `tail -f ~/.project-tracker/frontend.log` |
| Backend errors | `cat ~/.project-tracker/backend-error.log` |

---

## If Something Goes Wrong

```bash
# Check if services are loaded
launchctl list | grep projecttracker

# View error logs
cat ~/.project-tracker/backend-error.log
cat ~/.project-tracker/frontend-error.log

# Unload and reload
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
```

---

## After Code Changes

```bash
# Frontend changes
npm run build --prefix client
launchctl unload ~/Library/LaunchAgents/project-tracker-frontend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist

# Backend changes
launchctl unload ~/Library/LaunchAgents/project-tracker-backend.plist
launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist
```

---

**For more details, see [MACOS_SETUP.md](MACOS_SETUP.md)**
