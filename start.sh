#!/bin/bash
echo ""
echo " ===================================="
echo "  Mental Well-Being App - Starting"
echo " ===================================="
echo ""

if [ ! -d "node_modules" ]; then
  echo " Installing dependencies for the first time..."
  echo " This may take a few minutes."
  echo ""
  npm install
  echo ""
fi

echo " Starting app..."
echo " - Backend (database): http://localhost:3001"
echo " - Frontend (app):     http://localhost:5173"
echo ""
echo " Open http://localhost:5173 in your browser."
echo " Press Ctrl+C to stop."
echo ""

npm run start
