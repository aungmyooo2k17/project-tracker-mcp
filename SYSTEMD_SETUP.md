# 🚀 SystemD Setup Guide

Run Project Tracker as a system service with automatic startup, logging, and management via `systemctl`.

## Overview

```
Backend (Express) → Port 5010
Frontend (React)  → Port 5011

Both run as system services and start automatically on boot.
```

## Installation (One-Time Setup)

### Step 1: Build the Frontend

```bash
npm run build --prefix /Users/techfreshcars/personal-project/project-tracker/client
```

This creates optimized production files in `client/dist/`.

### Step 2: Install Services

```bash
cd /Users/techfreshcars/personal-project/project-tracker/systemd
sudo ./install.sh
```

This installs both systemd service files to `/etc/systemd/system/`.

**What it does**:
- ✅ Copies `project-tracker-backend.service`
- ✅ Copies `project-tracker-frontend.service`
- ✅ Reloads systemd configuration

---

## Quick Commands

### Start Services

```bash
# Start backend
sudo systemctl start project-tracker-backend

# Start frontend
sudo systemctl start project-tracker-frontend

# Or start both at once
sudo systemctl start project-tracker-backend project-tracker-frontend
```

### Stop Services

```bash
# Stop backend
sudo systemctl stop project-tracker-backend

# Stop frontend
sudo systemctl stop project-tracker-frontend

# Or stop both
sudo systemctl stop project-tracker-backend project-tracker-frontend
```

### Restart Services

```bash
# Restart both with one command
sudo systemctl restart project-tracker-backend project-tracker-frontend
```

### Check Status

```bash
# Check both
systemctl status project-tracker-backend project-tracker-frontend

# Or individually
systemctl status project-tracker-backend
systemctl status project-tracker-frontend
```

### View Logs

```bash
# Real-time backend logs
journalctl -u project-tracker-backend -f

# Real-time frontend logs
journalctl -u project-tracker-frontend -f

# Last 50 backend log lines
journalctl -u project-tracker-backend -n 50

# Backend logs from last hour
journalctl -u project-tracker-backend --since "1 hour ago"
```

---

## Enable Auto-Start on Boot

Make services start automatically when your system boots:

```bash
# Enable both services
sudo systemctl enable project-tracker-backend project-tracker-frontend

# Verify enabled
systemctl is-enabled project-tracker-backend
systemctl is-enabled project-tracker-frontend
```

**Output**: `enabled`

To disable auto-start:

```bash
sudo systemctl disable project-tracker-backend project-tracker-frontend
```

---

## Ports & Access

| Service | Port | URL |
|---------|------|-----|
| Backend API | 5010 | `http://localhost:5010/api` |
| Frontend UI | 5011 | `http://localhost:5011` |

---

## Useful Commands Reference

### Service Management

```bash
# Start a service
sudo systemctl start <service-name>

# Stop a service
sudo systemctl stop <service-name>

# Restart a service
sudo systemctl restart <service-name>

# Reload configuration (without stopping)
sudo systemctl reload <service-name>

# Check if running
systemctl is-active <service-name>

# Check if enabled on boot
systemctl is-enabled <service-name>

# Enable on boot
sudo systemctl enable <service-name>

# Disable on boot
sudo systemctl disable <service-name>

# View service status
systemctl status <service-name>
```

### Logging

```bash
# View logs (last 20 lines)
journalctl -u <service-name> -n 20

# Follow logs in real-time
journalctl -u <service-name> -f

# Logs from last 24 hours
journalctl -u <service-name> --since "24 hours ago"

# Logs with priority errors only
journalctl -u <service-name> -p err

# View all systemd logs
journalctl -x
```

### System Control

```bash
# Reload systemd configuration after changes
sudo systemctl daemon-reload

# List all services
systemctl list-units --type=service

# List enabled services
systemctl list-unit-files --state=enabled

# Stop all services
sudo systemctl stop project-tracker-backend project-tracker-frontend
```

---

## Troubleshooting

### Service Won't Start

**Check status**:
```bash
systemctl status project-tracker-backend
```

**View errors**:
```bash
journalctl -u project-tracker-backend -n 50
```

**Common issues**:
- ❌ Port already in use → Kill process on port 5010/5011
- ❌ Frontend not built → Run `npm run build --prefix client`
- ❌ File permissions → Run `sudo chown -R $USER /Users/techfreshcars/personal-project/project-tracker`

### Port Already in Use

Find and kill process:

```bash
# Find process on port 5010
lsof -i :5010

# Kill it
kill -9 <PID>
```

### Frontend Shows 404

Make sure frontend is built:

```bash
npm run build --prefix /Users/techfreshcars/personal-project/project-tracker/client
```

Then restart:

```bash
sudo systemctl restart project-tracker-frontend
```

### Can't Connect to Backend

Check if backend is running:

```bash
systemctl status project-tracker-backend
journalctl -u project-tracker-backend -f
```

Ensure port 5010 is listening:

```bash
lsof -i :5010
```

### Permission Issues

If you get "Permission denied" errors:

```bash
# Fix project ownership
sudo chown -R $USER /Users/techfreshcars/personal-project/project-tracker

# Fix database file permissions
chmod 666 /Users/techfreshcars/personal-project/project-tracker/server/tracker.db
```

---

## Development vs Production

### Development (Manual)

```bash
# Terminal 1: Backend
npm run dev --prefix server

# Terminal 2: Frontend
npm run dev --prefix client
```

**Ports**: 5010 (backend), 5011 (frontend)
**Hot reload**: Yes
**Use for**: Active development

### Production (SystemD)

```bash
# One-time build
npm run build --prefix client

# Run via systemd
sudo systemctl start project-tracker-backend project-tracker-frontend
```

**Ports**: 5010 (backend), 5011 (frontend)
**Auto-restart**: Yes
**Logging**: journalctl
**Use for**: Stable running service

---

## Daily Tasks

### Start Project Tracker

```bash
sudo systemctl start project-tracker-backend project-tracker-frontend
```

### Check It's Running

```bash
systemctl status project-tracker-backend project-tracker-frontend
```

### View Live Logs

```bash
# Terminal 1: Backend logs
journalctl -u project-tracker-backend -f

# Terminal 2: Frontend logs
journalctl -u project-tracker-frontend -f
```

### Stop Project Tracker

```bash
sudo systemctl stop project-tracker-backend project-tracker-frontend
```

### Restart After Code Changes

```bash
# Update code, then rebuild and restart
npm run build --prefix client
sudo systemctl restart project-tracker-frontend
```

For backend changes:

```bash
# Update code, then restart
sudo systemctl restart project-tracker-backend
```

---

## Advanced: Manual Service Management

### Create Service File

If installation script doesn't work, manually create services:

```bash
sudo nano /etc/systemd/system/project-tracker-backend.service
```

Paste content from `systemd/project-tracker-backend.service`, then:

```bash
sudo systemctl daemon-reload
sudo systemctl enable project-tracker-backend
sudo systemctl start project-tracker-backend
```

### Edit Service

```bash
sudo systemctl edit project-tracker-backend
```

### Remove Service

```bash
sudo systemctl stop project-tracker-backend
sudo systemctl disable project-tracker-backend
sudo rm /etc/systemd/system/project-tracker-backend.service
sudo systemctl daemon-reload
```

---

## Environment Variables

Services use these environment variables:

**Backend** (`project-tracker-backend.service`):
- `NODE_ENV=production`
- `PORT=5010`

**Frontend** (`project-tracker-frontend.service`):
- `NODE_ENV=production`
- `PORT=5011`

To customize, edit the service file:

```bash
sudo systemctl edit project-tracker-backend
```

Add under `[Service]`:

```ini
Environment="CUSTOM_VAR=value"
```

Then:

```bash
sudo systemctl daemon-reload
sudo systemctl restart project-tracker-backend
```

---

## Monitoring

### Health Check Script

Create `check-health.sh`:

```bash
#!/bin/bash

echo "🔍 Project Tracker Health Check"
echo "================================"
echo ""

# Check services
echo "📌 Services Status:"
systemctl status project-tracker-backend --no-pager | head -3
echo ""
systemctl status project-tracker-frontend --no-pager | head -3
echo ""

# Check ports
echo "📡 Port Status:"
lsof -i :5010 > /dev/null && echo "✅ Backend (5010) listening" || echo "❌ Backend (5010) not listening"
lsof -i :5011 > /dev/null && echo "✅ Frontend (5011) listening" || echo "❌ Frontend (5011) not listening"
echo ""

# Check logs for errors
echo "⚠️ Recent Errors:"
journalctl -u project-tracker-backend -n 5 -p err --no-pager
journalctl -u project-tracker-frontend -n 5 -p err --no-pager
```

Run:

```bash
chmod +x check-health.sh
./check-health.sh
```

---

## Summary

| Task | Command |
|------|---------|
| **Install** | `sudo ./systemd/install.sh` |
| **Start** | `sudo systemctl start project-tracker-backend project-tracker-frontend` |
| **Stop** | `sudo systemctl stop project-tracker-backend project-tracker-frontend` |
| **Restart** | `sudo systemctl restart project-tracker-backend project-tracker-frontend` |
| **Status** | `systemctl status project-tracker-backend project-tracker-frontend` |
| **Logs** | `journalctl -u project-tracker-backend -f` |
| **Enable Boot** | `sudo systemctl enable project-tracker-backend project-tracker-frontend` |
| **Access** | `http://localhost:5011` |

---

**Your Project Tracker is now ready to run as a production service! 🚀**
