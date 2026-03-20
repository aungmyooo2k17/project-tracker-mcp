#!/bin/bash

# Project Tracker - macOS LaunchD Restart Script

set -e

BACKEND_PLIST="$HOME/Library/LaunchAgents/project-tracker-backend.plist"
FRONTEND_PLIST="$HOME/Library/LaunchAgents/project-tracker-frontend.plist"

echo "🍎 Project Tracker - macOS LaunchD Restart"
echo "==========================================="
echo ""

# Check if services are installed
if [ ! -f "$BACKEND_PLIST" ] || [ ! -f "$FRONTEND_PLIST" ]; then
    echo "❌ Error: Services not installed"
    echo "   Run ./macos/install-launchd.sh first"
    exit 1
fi

# Restart Backend
echo "🔄 Restarting backend (port 5010)..."
launchctl unload "$BACKEND_PLIST" 2>/dev/null || true
sleep 1
launchctl load "$BACKEND_PLIST"
echo "   ✅ Backend restarted"
echo ""

# Restart Frontend
echo "🔄 Restarting frontend (port 5011)..."
launchctl unload "$FRONTEND_PLIST" 2>/dev/null || true
sleep 1
launchctl load "$FRONTEND_PLIST"
echo "   ✅ Frontend restarted"
echo ""

# Check status
echo "📊 Service Status:"
echo "===================="
launchctl list | grep projecttracker || echo "   (services starting...)"
echo ""

echo "✅ Restart complete!"
echo ""
echo "🌐 Access at: http://localhost:5011"
echo ""
