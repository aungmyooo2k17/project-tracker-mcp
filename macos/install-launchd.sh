#!/bin/bash

# Project Tracker - macOS LaunchD Installation Script

set -e

PROJECT_ROOT="/Users/techfreshcars/personal-project/project-tracker"
LAUNCHD_DIR="$HOME/Library/LaunchAgents"
LOGS_DIR="$HOME/.project-tracker"

echo "🍎 Project Tracker - macOS LaunchD Installation"
echo "=============================================="
echo ""

# Create logs directory
echo "📁 Creating log directory..."
mkdir -p "$LOGS_DIR"

# Check if project files exist
if [ ! -f "$PROJECT_ROOT/server/server.js" ]; then
    echo "❌ Error: Project files not found at $PROJECT_ROOT"
    exit 1
fi

echo "📝 Installing launchd services..."
echo ""

# Copy backend plist
echo "  → Installing backend service (port 5010)..."
cp "$PROJECT_ROOT/macos/project-tracker-backend.plist" "$LAUNCHD_DIR/"
chmod 644 "$LAUNCHD_DIR/project-tracker-backend.plist"

# Copy frontend plist
echo "  → Installing frontend service (port 5011)..."
cp "$PROJECT_ROOT/macos/project-tracker-frontend.plist" "$LAUNCHD_DIR/"
chmod 644 "$LAUNCHD_DIR/project-tracker-frontend.plist"

echo ""
echo "✅ Installation complete!"
echo ""
echo "=============================================="
echo "📌 NEXT STEPS:"
echo "=============================================="
echo ""
echo "1️⃣  Build the frontend (one-time):"
echo "   npm run build --prefix $PROJECT_ROOT/client"
echo ""
echo "2️⃣  Load services:"
echo "   launchctl load ~/Library/LaunchAgents/project-tracker-backend.plist"
echo "   launchctl load ~/Library/LaunchAgents/project-tracker-frontend.plist"
echo ""
echo "3️⃣  Check status:"
echo "   launchctl list | grep projecttracker"
echo ""
echo "4️⃣  View logs:"
echo "   tail -f ~/.project-tracker/backend.log"
echo "   tail -f ~/.project-tracker/frontend.log"
echo ""
echo "📍 Access the application at:"
echo "   http://localhost:5011"
echo ""
echo "=============================================="
echo ""
echo "💡 TIPS:"
echo "  • Services auto-start on login (LaunchAgent)"
echo "  • View all commands: launchctl help"
echo "  • See detailed logs: cat ~/.project-tracker/*.log"
echo ""
