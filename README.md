# Family Vault Application

A comprehensive family document management and organization platform built with React, TypeScript, and Node.js.

## 🏠 Overview

Family Vault is a secure, user-friendly application designed to help families organize, store, and manage important documents, reminders, and information. The application features a modern interface with responsive design and comprehensive navigation.

## ✨ Features

### Core Functionality
- **Dashboard**: Central hub with overview of all family activities and quick access to key features
- **Inbox**: Message management and communication center with enhanced left sidebar navigation
- **Reminders**: Task and reminder management system
- **Property Management**: Property information, maintenance tracking, and documentation
- **Finance Management**: Financial document organization and tracking
- **Referrals**: Professional referral network and recommendations

### Enhanced Navigation
- **Responsive Left Sidebar**: Enhanced navigation with collapsible sidebar functionality
- **Mobile-Friendly Design**: Fully responsive across all device sizes
- **Interactive Components**: Smooth animations and user-friendly interactions
- **Dark/Light Theme Support**: Consistent theming throughout the application

### Document Management
- **Upload Center**: Secure document upload and storage
- **File Organization**: Categorized document management
- **Search Functionality**: Quick document retrieval
- **Sharing Capabilities**: Secure document sharing with family members

### Specialized Pages
- **Estate Planning**: Healthcare directives and estate planning tools
- **Emergency Planning**: Disaster planning and emergency contacts
- **Travel Management**: International travel documentation
- **Family Guides**: Comprehensive checklists and guides for life events
- **Digital Security**: Security management and digital asset protection

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Kassie406/familyvault-app.git
   cd familyvault-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Start the backend server** (in a separate terminal)
   ```bash
   npm run server
   ```

The application will be available at `http://localhost:5173` (frontend) and `http://localhost:3000` (backend).

## 📁 Project Structure

```
family-vault/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── inbox/      # Inbox-specific components
│   │   │   ├── family/     # Family management components
│   │   │   ├── upload/     # File upload components
│   │   │   ├── ui/         # Base UI components
│   │   │   └── ...
│   │   ├── pages/          # Application pages/routes
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Utility functions
│   │   ├── types/          # TypeScript type definitions
│   │   └── styles/         # Global styles and themes
├── server/                 # Backend Node.js application
│   ├── routes/             # API routes
│   ├── middleware/         # Express middleware
│   ├── models/             # Data models
│   └── utils/              # Server utilities
├── shared/                 # Shared utilities and types
├── public/                 # Static assets
└── docs/                   # Documentation
```

## 🛠️ Key Components

### Enhanced Left Sidebar (`EnhancedLeftSidebar.tsx`)
- Responsive navigation component
- Collapsible functionality
- Mobile-optimized design
- Integrated with all major pages

### Sidebar Layout (`sidebar-layout.tsx`)
- Main layout wrapper for sidebar functionality
- Handles responsive behavior
- Manages sidebar state across the application

### Upload Components
- `LeftSidebar.tsx`: Upload-specific navigation
- `SimpleLeftSidebar.tsx`: Simplified navigation variant
- Drag-and-drop file upload functionality

## 🎨 Styling and Theming

The application uses:
- **Tailwind CSS**: For utility-first styling
- **Custom CSS**: For specific component styling
- **Responsive Design**: Mobile-first approach
- **Dark/Light Themes**: Consistent theming system

## 📱 Responsive Design

The application is fully responsive with:
- **Desktop**: Full sidebar navigation with expanded features
- **Tablet**: Collapsible sidebar with touch-friendly interactions
- **Mobile**: Hamburger menu with slide-out navigation

## 🔧 Development Scripts

```bash
# Start development server
npm run dev

# Start backend server
npm run server

# Build for production
npm run build

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
Ensure all required environment variables are set:
- Database connection strings
- API keys
- Authentication secrets
- File storage configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation in the `/docs` folder
- Review the setup guides in the project root

## 🔄 Recent Updates

### Navigation Improvements
- Enhanced left sidebar with improved responsiveness
- Fixed mobile navigation issues
- Added smooth animations and transitions
- Improved accessibility features

### Feature Additions
- Comprehensive inbox management
- Enhanced document upload functionality
- Improved property and finance management
- Added referral system

### Bug Fixes
- Fixed sidebar interactivity issues
- Resolved mobile responsiveness problems
- Improved cross-browser compatibility
- Enhanced performance optimizations

---

**Family Vault** - Organizing your family's important information, one document at a time. 🏠✨
