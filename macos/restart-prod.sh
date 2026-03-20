#!/bin/bash

# Project Tracker - macOS Production Restart (with build)

set -e

PROJECT_ROOT="/Users/techfreshcars/personal-project/project-tracker"
BACKEND_PLIST="$HOME/Library/LaunchAgents/project-tracker-backend.plist"
FRONTEND_PLIST="$HOME/Library/LaunchAgents/project-tracker-frontend.plist"

echo "🍎 Project Tracker - Production Restart (Build + LaunchD)"
echo "========================================================"
echo ""

# Check if services are installed
if [ ! -f "$BACKEND_PLIST" ] || [ ! -f "$FRONTEND_PLIST" ]; then
    echo "❌ Error: Services not installed"
    echo "   Run ./macos/install-launchd.sh first"
    exit 1
fi

# Build Frontend
echo "🏗️  Building frontend..."
npm run build --prefix "$PROJECT_ROOT/client"
echo "   ✅ Frontend built"
echo ""

# Stop Services
echo "⏹️  Stopping services..."
launchctl unload "$BACKEND_PLIST" 2>/dev/null || true
launchctl unload "$FRONTEND_PLIST" 2>/dev/null || true
sleep 1
echo "   ✅ Services stopped"
echo ""

# Start Services
echo "🚀 Starting services..."
launchctl load "$BACKEND_PLIST"
echo "   ✅ Backend started (port 5010)"
sleep 1
launchctl load "$FRONTEND_PLIST"
echo "   ✅ Frontend started (port 5011)"
echo ""

# Check status
echo "📊 Service Status:"
echo "===================="
launchctl list | grep projecttracker || echo "   (services starting...)"
echo ""

echo "✅ Production restart complete!"
echo ""
echo "🌐 Access at: http://localhost:5011"
echo "📊 API at: http://localhost:5010/api"
echo ""
