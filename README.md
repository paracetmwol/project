# Taskflow - Task Management Application

A modern task management application built with React, TypeScript, and Vite, featuring a clean and responsive user interface styled with TailwindCSS.

## Features

- Task Management with TodoList
- Journal Entry System
- Statistics Dashboard
- Welcome Screen for New Users
- PDF Export Functionality
- Responsive Navigation
- Persistent Storage

## Tech Stack

- **React** - Frontend library
- **TypeScript** - Type safety and better developer experience
- **Vite** - Next generation frontend tooling
- **TailwindCSS** - Utility-first CSS framework
- **ESLint** - Code linting
- **PostCSS** - CSS processing

## Project Structure

```
src/
├── components/
│   ├── Journal.tsx        # Journal component for diary entries
│   ├── LandingPage.tsx    # Main landing page
│   ├── Navigation.tsx     # Navigation component
│   ├── Statistics.tsx     # Statistics dashboard
│   ├── TodoList.tsx       # Todo list management
│   └── WelcomeScreen.tsx  # New user welcome screen
├── utils/
│   ├── dateUtils.ts       # Date manipulation utilities
│   ├── pdfGenerator.ts    # PDF generation functionality
│   ├── storage.ts         # Local storage management
│   └── textFormatter.ts   # Text formatting utilities
├── App.tsx               # Main application component
├── main.tsx             # Application entry point
└── types.ts             # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd taskflow
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Start the development server
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173`

### Build

To create a production build:

```bash
npm run build
# or
yarn build
```

## Scripts

- `dev`: Start development server
- `build`: Create production build
- `preview`: Preview production build locally

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
