#!/bin/bash

# Project Tracker - SystemD Service Installation Script

set -e

PROJECT_ROOT="/Users/techfreshcars/personal-project/project-tracker"
SYSTEMD_DIR="/etc/systemd/system"

echo "🚀 Project Tracker - SystemD Installation"
echo "=========================================="
echo ""

# Check if running as root
if [[ $EUID -ne 0 ]]; then
   echo "❌ This script must be run as root (use: sudo ./install.sh)"
   exit 1
fi

# Check if project files exist
if [ ! -f "$PROJECT_ROOT/server/server.js" ]; then
    echo "❌ Error: Project files not found at $PROJECT_ROOT"
    exit 1
fi

echo "📝 Installing systemd services..."
echo ""

# Copy backend service
echo "  → Installing backend service (port 5010)..."
cp "$PROJECT_ROOT/systemd/project-tracker-backend.service" "$SYSTEMD_DIR/"
chmod 644 "$SYSTEMD_DIR/project-tracker-backend.service"

# Copy frontend service
echo "  → Installing frontend service (port 5011)..."
cp "$PROJECT_ROOT/systemd/project-tracker-frontend.service" "$SYSTEMD_DIR/"
chmod 644 "$SYSTEMD_DIR/project-tracker-frontend.service"

# Reload systemd
echo ""
echo "🔄 Reloading systemd daemon..."
systemctl daemon-reload

echo ""
echo "✅ Installation complete!"
echo ""
echo "=========================================="
echo "📌 NEXT STEPS:"
echo "=========================================="
echo ""
echo "1️⃣  Build the frontend (one-time):"
echo "   npm run build --prefix /Users/techfreshcars/personal-project/project-tracker/client"
echo ""
echo "2️⃣  Start the services:"
echo "   sudo systemctl start project-tracker-backend"
echo "   sudo systemctl start project-tracker-frontend"
echo ""
echo "3️⃣  Enable auto-start on boot:"
echo "   sudo systemctl enable project-tracker-backend"
echo "   sudo systemctl enable project-tracker-frontend"
echo ""
echo "4️⃣  Check status:"
echo "   systemctl status project-tracker-backend"
echo "   systemctl status project-tracker-frontend"
echo ""
echo "5️⃣  View logs:"
echo "   journalctl -u project-tracker-backend -f"
echo "   journalctl -u project-tracker-frontend -f"
echo ""
echo "📍 Access the application at:"
echo "   http://localhost:5011"
echo ""
echo "=========================================="
