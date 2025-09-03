# Interactive Counter

An interactive counter application built with React 18 and TypeScript, featuring multiple increment/decrement options, limits, and conditional styling.

## 🎯 Project Overview

This project teaches fundamental React concepts including state management with `useState`, event handling, conditional rendering, and TypeScript integration. You'll build a counter with advanced features like custom increments, limits, and visual feedback.

## ✨ Features

- Basic increment/decrement functionality
- Custom increment/decrement by specified amount
- Set maximum and minimum limits
- Reset to zero functionality
- Conditional styling based on counter value
- Input validation and error handling
- Responsive design with Tailwind CSS

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Bun
- **Package Manager**: Bun

## 📋 Prerequisites

- Node.js 20v
- Bun (latest version)
- Basic knowledge of React and TypeScript

## 🚀 Getting Started

### 1. Clone or create the project

```bash
# Create new React project with TypeScript
bun create react-app interactive-counter --template typescript
cd interactive-counter
```

### 2. Install dependencies

```bash
# Install Tailwind CSS
bun add -D tailwindcss postcss autoprefixer
bun dlx tailwindcss init -p

# Configure tailwind.config.js
```

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 3. Add Tailwind directives to CSS

Add to `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 4. Run the development server

```bash
bun dev
```

The application will be available at `http://localhost:3000`

## 🏗 Project Structure

```
interactive-counter/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Counter.tsx
│   │   ├── CounterControls.tsx
│   │   └── CounterDisplay.tsx
│   ├── hooks/
│   │   └── useCounter.ts
│   ├── types/
│   │   └── counter.ts
│   ├── utils/
│   │   └── validation.ts
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── package.json
├── tsconfig.json
└── tailwind.config.js
```

## 🎯 Learning Objectives

- **State Management**: Master `useState` hook with TypeScript
- **Event Handling**: Handle button clicks and input changes
- **Conditional Rendering**: Apply different styles based on state
- **Component Architecture**: Break down UI into reusable components
- **TypeScript Integration**: Type props, state, and event handlers
- **Validation**: Implement input validation and error handling
- **Responsive Design**: Create mobile-friendly layouts with Tailwind

## 📝 Implementation Checklist

### Core Features
- [ ] Basic counter with increment/decrement buttons
- [ ] Display current counter value
- [ ] Reset functionality
- [ ] TypeScript interfaces for component props

### Advanced Features
- [ ] Custom increment/decrement input
- [ ] Set minimum and maximum limits
- [ ] Conditional styling (red for negative, green for positive)
- [ ] Step increment (increment by 5, 10, etc.)
- [ ] Validation for limit inputs
- [ ] Error messages for invalid operations

### Code Quality
- [ ] Proper TypeScript typing throughout
- [ ] Component separation and reusability
- [ ] Custom hook for counter logic
- [ ] Consistent code formatting
- [ ] Responsive design implementation

## 🧪 Testing Scenarios

Test these scenarios to ensure your implementation works correctly:

1. **Basic Operations**: Increment, decrement, and reset
2. **Limits**: Try to go beyond set maximum/minimum values
3. **Custom Increments**: Test with various step values
4. **Edge Cases**: Very large numbers, negative limits
5. **Responsive**: Test on different screen sizes

## 🎨 Design Guidelines

- Clean, minimal interface
- Clear visual feedback for different states
- Accessible button sizing for mobile devices
- Color coding for positive/negative values
- Smooth transitions and hover effects

## 📚 Key Concepts Covered

- `useState` hook with TypeScript generics
- Event handlers with proper typing
- Conditional classes with Tailwind
- Component composition patterns
- Input validation and error handling
- Responsive design principles

## 🔧 Commands

```bash
# Development
bun dev

# Build for production
bun run build

# Preview production build
bun run preview

# Type checking
bun run tsc --noEmit

# Linting (if configured)
bun run lint
```

## 🌟 Next Steps

After completing this project, consider these enhancements:

- Add animations for counter changes
- Implement keyboard shortcuts
- Add counter history/undo functionality
- Create themes or color schemes
- Add unit tests with Jest/Testing Library

Happy coding! 🚀