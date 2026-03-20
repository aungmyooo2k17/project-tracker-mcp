# ⚡ SystemD Quick Reference

**One-liner cheat sheet for running Project Tracker as a service.**

## One-Time Setup

```bash
# 1. Build frontend
npm run build --prefix /Users/techfreshcars/personal-project/project-tracker/client

# 2. Install services
cd /Users/techfreshcars/personal-project/project-tracker/systemd
sudo ./install.sh

# 3. Enable auto-start (optional)
sudo systemctl enable project-tracker-backend project-tracker-frontend
```

---

## Daily Usage

### Start Everything

```bash
sudo systemctl start project-tracker-backend project-tracker-frontend
```

### Check Status

```bash
systemctl status project-tracker-backend project-tracker-frontend
```

### Stop Everything

```bash
sudo systemctl stop project-tracker-backend project-tracker-frontend
```

### Restart Everything

```bash
sudo systemctl restart project-tracker-backend project-tracker-frontend
```

### View Logs (Real-Time)

```bash
# Backend logs
journalctl -u project-tracker-backend -f

# Frontend logs
journalctl -u project-tracker-frontend -f

# Both (in separate terminals)
```

---

## Access

- **Frontend**: http://localhost:5011
- **Backend API**: http://localhost:5010/api

---

## Common Commands

| What You Want | Command |
|---|---|
| Start backend | `sudo systemctl start project-tracker-backend` |
| Stop backend | `sudo systemctl stop project-tracker-backend` |
| Restart backend | `sudo systemctl restart project-tracker-backend` |
| Backend status | `systemctl status project-tracker-backend` |
| Backend logs | `journalctl -u project-tracker-backend -f` |
| Start frontend | `sudo systemctl start project-tracker-frontend` |
| Stop frontend | `sudo systemctl stop project-tracker-frontend` |
| Restart frontend | `sudo systemctl restart project-tracker-frontend` |
| Frontend status | `systemctl status project-tracker-frontend` |
| Frontend logs | `journalctl -u project-tracker-frontend -f` |
| Enable on boot | `sudo systemctl enable project-tracker-backend project-tracker-frontend` |
| Disable on boot | `sudo systemctl disable project-tracker-backend project-tracker-frontend` |

---

## If Something Goes Wrong

```bash
# Check what's running
systemctl status project-tracker-backend
systemctl status project-tracker-frontend

# See the error
journalctl -u project-tracker-backend -n 20
journalctl -u project-tracker-frontend -n 20

# Restart
sudo systemctl restart project-tracker-backend project-tracker-frontend
```

---

## After Code Changes

```bash
# Frontend changes
npm run build --prefix client
sudo systemctl restart project-tracker-frontend

# Backend changes
sudo systemctl restart project-tracker-backend
```

---

**That's it! For more details, see [SYSTEMD_SETUP.md](SYSTEMD_SETUP.md)**
