# 🔌 Ports & Deployment Guide

Complete guide to running Project Tracker on ports 5010-5011 with systemd.

## Port Configuration

### Ports Used

| Service | Port | Environment Variable |
|---------|------|----------------------|
| Backend API | 5010 | `PORT=5010` (default) |
| Frontend UI | 5011 | Fixed in vite.config.js |

### Port Changes Made

**Backend** (`server/server.js`):
```javascript
const PORT = process.env.PORT || 5010;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

**Frontend** (`client/vite.config.js`):
```javascript
server: {
  port: 5011,
  proxy: {
    '/api': 'http://localhost:5010'
  }
}
```

---

## Two Ways to Run

### 1️⃣ Development Mode (Manual)

**For active development with hot reload**

```bash
# Terminal 1 - Backend
npm run dev --prefix server
# Runs on http://localhost:5010

# Terminal 2 - Frontend (new terminal)
npm run dev --prefix client
# Runs on http://localhost:5011

# Open browser: http://localhost:5011
```

**Pros**:
- ✅ Hot reload (changes refresh instantly)
- ✅ Better debugging
- ✅ Full source maps

**Cons**:
- ❌ Manual management
- ❌ Stops when terminal closes

---

### 2️⃣ Production Mode (SystemD)

**For stable, always-running service**

#### Initial Setup (One Time)

```bash
# 1. Build frontend for production
npm run build --prefix client

# 2. Install systemd services
cd systemd
sudo ./install.sh

# 3. (Optional) Enable auto-start on boot
sudo systemctl enable project-tracker-backend project-tracker-frontend
```

#### Daily Usage

```bash
# Start both services
sudo systemctl start project-tracker-backend project-tracker-frontend

# Check status
systemctl status project-tracker-backend project-tracker-frontend

# View logs
journalctl -u project-tracker-backend -f
journalctl -u project-tracker-frontend -f

# Stop services
sudo systemctl stop project-tracker-backend project-tracker-frontend
```

**Pros**:
- ✅ Automatic restart on failure
- ✅ Auto-start on system boot
- ✅ Centralized logging (journalctl)
- ✅ Production-optimized

**Cons**:
- ❌ No hot reload
- ❌ Need to rebuild frontend for UI changes

---

## Setup Instructions

### Step 1: Install Dependencies (One-Time)

```bash
npm install --prefix server
npm install --prefix client
npm install --prefix mcp-server
```

### Step 2: Development Testing (Optional)

Test that everything works in development mode:

```bash
# Terminal 1
npm run dev --prefix server

# Terminal 2 (new terminal)
npm run dev --prefix client

# Test in browser: http://localhost:5011
```

### Step 3: Setup SystemD (One-Time)

```bash
# Build frontend for production
npm run build --prefix client

# Install services
cd systemd
sudo ./install.sh
```

What the installer does:
- ✅ Copies service files to `/etc/systemd/system/`
- ✅ Reloads systemd configuration
- ✅ Ready to start services

### Step 4: Enable Auto-Start (Optional)

```bash
# Enable both services to start on boot
sudo systemctl enable project-tracker-backend project-tracker-frontend

# Verify enabled
systemctl is-enabled project-tracker-backend
systemctl is-enabled project-tracker-frontend
# Should output: "enabled"
```

---

## Daily Workflow

### Check Everything's Running

```bash
systemctl status project-tracker-backend project-tracker-frontend
```

Expected output:
```
● project-tracker-backend.service - Project Tracker Backend API Server
     Loaded: loaded (/etc/systemd/system/project-tracker-backend.service; enabled; vendor preset: disabled)
     Active: active (running) since...
```

### View Real-Time Logs

```bash
# Backend logs in real-time
journalctl -u project-tracker-backend -f

# Or frontend logs
journalctl -u project-tracker-frontend -f

# Or both (separate terminals)
```

### Make Code Changes

**For frontend changes**:
```bash
# Edit code, then rebuild and restart
npm run build --prefix client
sudo systemctl restart project-tracker-frontend
```

**For backend changes**:
```bash
# Edit code, then restart
sudo systemctl restart project-tracker-backend
```

### Access the Application

- **Frontend**: http://localhost:5011
- **Backend API**: http://localhost:5010/api
- **MCP Server**: Connected via `@project-tracker` in Claude Code

---

## SystemD Service Files

### Backend Service

**Location**: `/etc/systemd/system/project-tracker-backend.service`

```ini
[Unit]
Description=Project Tracker Backend API Server
After=network.target

[Service]
Type=simple
User=techfreshcars
WorkingDirectory=/Users/techfreshcars/personal-project/project-tracker/server
Environment="NODE_ENV=production"
Environment="PORT=5010"
ExecStart=/usr/local/bin/node /Users/techfreshcars/personal-project/project-tracker/server/server.js
Restart=always
RestartSec=10
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
```

### Frontend Service

**Location**: `/etc/systemd/system/project-tracker-frontend.service`

```ini
[Unit]
Description=Project Tracker Frontend UI Server
After=network.target

[Service]
Type=simple
User=techfreshcars
WorkingDirectory=/Users/techfreshcars/personal-project/project-tracker/client
Environment="NODE_ENV=production"
Environment="PORT=5011"
ExecStart=/usr/local/bin/node /Users/techfreshcars/personal-project/project-tracker/client/serve.js
Restart=always
RestartSec=10
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
```

---

## Troubleshooting

### Service Won't Start

```bash
# Check status
systemctl status project-tracker-backend

# View error logs
journalctl -u project-tracker-backend -n 20
```

**Common causes**:
- Port already in use: `lsof -i :5010`
- Frontend not built: `npm run build --prefix client`
- Permission issues: `sudo chown -R $USER /path/to/project`

### Frontend Shows 404

Frontend must be built for production serving:

```bash
npm run build --prefix client
sudo systemctl restart project-tracker-frontend
```

### Can't Reach Backend from Frontend

Check backend is running:

```bash
systemctl status project-tracker-backend
curl http://localhost:5010/api/projects
```

### Logs Not Showing

View systemd logs:

```bash
journalctl -u project-tracker-backend -n 50
journalctl -u project-tracker-frontend -n 50

# Or follow in real-time
journalctl -u project-tracker-backend -f
```

---

## Quick Command Reference

| Task | Command |
|------|---------|
| **Setup** | `cd systemd && sudo ./install.sh` |
| **Start** | `sudo systemctl start project-tracker-backend project-tracker-frontend` |
| **Stop** | `sudo systemctl stop project-tracker-backend project-tracker-frontend` |
| **Restart** | `sudo systemctl restart project-tracker-backend project-tracker-frontend` |
| **Status** | `systemctl status project-tracker-backend project-tracker-frontend` |
| **Logs** | `journalctl -u project-tracker-backend -f` |
| **Enable Boot** | `sudo systemctl enable project-tracker-backend project-tracker-frontend` |
| **Disable Boot** | `sudo systemctl disable project-tracker-backend project-tracker-frontend` |
| **Access** | `http://localhost:5011` |

---

## Environment Variables

### Backend

Set in service file or via command line:

```bash
PORT=5010              # API port
NODE_ENV=production    # Environment
```

### Frontend

Fixed configuration in `client/vite.config.js`:
- Port: 5011
- Backend proxy: http://localhost:5010

---

## Monitoring

### Simple Health Check

```bash
#!/bin/bash
echo "=== Project Tracker Health ==="
echo ""
echo "Backend:"
curl -s http://localhost:5010/api/projects >/dev/null && echo "✅ Responding" || echo "❌ Not responding"
systemctl status project-tracker-backend --no-pager | grep Active

echo ""
echo "Frontend:"
curl -s http://localhost:5011 >/dev/null && echo "✅ Responding" || echo "❌ Not responding"
systemctl status project-tracker-frontend --no-pager | grep Active
```

### Automated Monitoring

Add to crontab:

```bash
*/5 * * * * curl -f http://localhost:5010/api/projects || systemctl restart project-tracker-backend
```

---

## Performance Notes

### Development vs Production

| Aspect | Development | Production |
|--------|-------------|-----------|
| Build | Hot reload | Pre-built (faster) |
| Bundle | Source maps | Optimized, minified |
| Size | Large | Small (optimized) |
| Speed | Slower dev reload | Faster serving |
| Memory | Dynamic | Lower footprint |

**Use development for coding, production for deployment.**

---

## Next Steps

1. **Complete setup**: Run `sudo ./systemd/install.sh`
2. **Enable auto-start**: `sudo systemctl enable project-tracker-backend project-tracker-frontend`
3. **Start services**: `sudo systemctl start project-tracker-backend project-tracker-frontend`
4. **Verify working**: Open `http://localhost:5011`
5. **Check logs**: `journalctl -u project-tracker-backend -f`

---

**Your Project Tracker is production-ready! 🚀**

See [SYSTEMD_QUICK_REFERENCE.md](SYSTEMD_QUICK_REFERENCE.md) for daily command reference.
