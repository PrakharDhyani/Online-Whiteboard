# Online Collaborative Whiteboard

A real-time collaborative whiteboard application built with modern web technologies.

## Project Structure

This repository contains two versions of the online whiteboard:

### 📁 v1/ - Legacy Implementation
- **Technology Stack:** HTML, CSS, JavaScript (Vanilla), Node.js, Socket.io
- **Description:** Original implementation with basic collaborative drawing features
- **Features:**
  - Real-time collaborative drawing
  - Color selection
  - Brush width adjustment
  - Clear canvas
  - Undo functionality

### 📁 v2/ - Modern Implementation (In Progress)
- **Technology Stack:** React, TypeScript, Node.js, Socket.io
- **Description:** Refactored version with React and TypeScript for better maintainability
- **Structure:**
  - `client/` - React TypeScript frontend
  - `server/` - Node.js backend with optimized Socket.io implementation

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Running v1 (Legacy)

```bash
cd v1
npm install
npm start
```

### Running v2 (Modern)

#### Backend Server
```bash
cd v2/server
npm install
npm run dev
```

#### Frontend Client
```bash
cd v2/client
npm install
npm start
```

#### Run Both (from v2 root)
```bash
cd v2
npm run install-all
npm run dev
```

## Features

### Current Features (v1)
- ✅ Real-time collaborative drawing
- ✅ Multiple color selection
- ✅ Adjustable brush width
- ✅ Clear canvas
- ✅ Undo functionality
- ✅ Touch and mouse support

### Planned Features (v2)
- 🚧 React TypeScript implementation
- 🚧 Enhanced drawing tools
- 🚧 User authentication
- 🚧 Download whiteboard as image
- 🚧 Video calling integration

## Technology Stack

### v1 (Legacy)
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express, Socket.io

### v2 (Modern)
- Frontend: React 18, TypeScript, React Scripts
- Backend: Node.js, Express, Socket.io (v4.7+)
- Build Tools: TypeScript, Concurrently

## Development

### Backend Optimizations (v2)
- Optimized broadcasting using `socket.broadcast.emit()`
- Data validation for incoming socket events
- Error handling and logging
- Production-ready configuration with CORS

## License

ISC

## Author

Your Name
