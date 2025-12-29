#!/bin/bash

echo "🚀 Setting up Xentora project..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed."
    echo ""
    echo "Please install Node.js first using one of these methods:"
    echo ""
    echo "Method 1 - Official Installer:"
    echo "1. Visit https://nodejs.org/"
    echo "2. Download and install the LTS version"
    echo ""
    echo "Method 2 - Using Homebrew:"
    echo "1. Install Homebrew: /bin/bash -c \"\$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""
    echo "2. Install Node.js: brew install node"
    echo ""
    echo "Method 3 - Using NVM:"
    echo "1. Install NVM: curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash"
    echo "2. Restart terminal and run: nvm install node"
    echo ""
    echo "After installation, run this script again: ./setup.sh"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    echo "npm should come with Node.js. Please reinstall Node.js."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"

# Clean everything for fresh start
echo "🧹 Cleaning previous installation and build cache..."
rm -rf node_modules package-lock.json .next

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🎉 Setup complete! To start the development server, run:"
    echo "   npm run dev"
    echo ""
    echo "Then open http://localhost:3000 in your browser"
    echo ""
    echo "Available commands:"
    echo "   npm run dev   - Start development server"
    echo "   npm run build - Build for production"
    echo "   npm run start - Start production server"
    echo "   npm run lint  - Run ESLint"
    echo ""
    echo "If you encounter chunk loading errors, try:"
    echo "   rm -rf .next && npm run dev"
else
    echo "❌ Failed to install dependencies"
    echo "Try running: npm install --verbose"
    exit 1
fi