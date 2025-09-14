# Taskyy - Task Manager Mobile App

A React Native task management application built with Expo, featuring local storage and offline functionality.

## 🚀 Features

- ✅ Create, edit, and delete tasks
- 📅 Quick date selection with preset options (+1 Hour, +3 Hours, Tomorrow, Next Week)
- 🎯 Priority levels (Low, Medium, High)
- 📱 Cross-platform (iOS, Android, Web)
- 💾 Local storage with AsyncStorage
- 🎨 Modern, clean UI design

## 🛠️ How to Run the Project

### Prerequisites
- **Node.js** (version 18 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g @expo/cli`)

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on your preferred platform:**

   **Mobile Device (Recommended):**
   - Install **Expo Go** app ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
   - Scan the QR code from your terminal

   **Android Emulator:**
   ```bash
   npm run android
   ```

   **iOS Simulator (macOS only):**
   ```bash
   npm run ios
   ```

   **Web Browser:**
   ```bash
   npm run web
   ```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx       # Custom button component
│   ├── Input.tsx        # Text input component
│   ├── TaskForm.tsx     # Task creation/editing form
│   ├── TaskItem.tsx     # Individual task display
│   └── FloatingActionButton.tsx  # Add task button
├── context/            # State management
│   └── TaskContext.tsx  # Global task state and operations
├── navigation/         # App navigation
│   ├── index.tsx       # Navigation setup
│   └── MainStack.tsx   # Stack navigator configuration
├── screens/           # App screens
│   ├── TaskListScreen.tsx    # Main task list view
│   └── TaskFormScreen.tsx    # Task creation/editing screen
├── types/             # TypeScript definitions
│   └── task.ts        # Task interface and enums
└── utils/             # Helper functions
    └── storage.ts     # AsyncStorage operations
```

### Key Files:
- **App.tsx**: Main app entry point
- **package.json**: Dependencies and scripts
- **app.json**: Expo configuration
- **tsconfig.json**: TypeScript configuration
