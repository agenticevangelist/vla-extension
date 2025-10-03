# Vibe Learning - Interactive Programming Learning Extension

![Vibe Learning](./assets/extension-icon.png)

**Vibe Learning** is a VSCode extension that helps you learn programming interactively, right inside your code editor. Track your progress, continue where you left off, and master programming concepts one lesson at a time.

## 🌟 Features

### 📚 **Interactive Lessons**
- Learn JavaScript, Python, React, and more
- Step-by-step guided tutorials
- Real code examples you can copy and practice
- Clear explanations and practical tasks

### 📊 **Progress Tracking**
- Resume lessons exactly where you left off
- Visual progress bars show your advancement
- Track completed lessons and total learning time
- Beautiful welcome screen with your learning stats

### 🎯 **Beginner to Advanced**
- Lessons for all skill levels (Beginner, Intermediate, Advanced)
- Difficulty indicators help you choose the right content
- Structured learning path from basics to advanced topics

### 💡 **Beautiful UI**
- Modern, clean interface that matches VSCode theme
- Smooth animations and transitions
- Responsive design that works in any panel size

## 🚀 Getting Started

1. **Install the Extension**
   - Open VSCode
   - Go to Extensions (Cmd+Shift+X / Ctrl+Shift+X)
   - Search for "Vibe Learning"
   - Click Install

2. **Open Vibe Learning Panel**
   - Click on the Vibe Learning icon in the Activity Bar (left sidebar)
   - Or use Command Palette (Cmd+Shift+P / Ctrl+Shift+P) and search "Vibe Learning: Start Lesson"

3. **Start Learning**
   - Browse available lessons
   - Select a lesson to begin
   - Follow the step-by-step instructions
   - Complete tasks and practice coding

## 📖 Available Lessons

### JavaScript Fundamentals (Beginner - 30 min)
Learn the basics of JavaScript including:
- Variables and Data Types
- Basic Operators
- Functions
- Arrays
- Objects

### Python Fundamentals (Beginner - 35 min)
Master Python basics with:
- Variables and Types
- Lists and Tuples
- Functions
- Conditionals
- Loops

### React Components (Intermediate - 40 min)
Build React applications with:
- Functional Components
- Props
- useState Hook
- useEffect Hook

## 🎨 Screenshots

### Welcome Screen
The welcome screen greets you and shows your current learning progress with a visual progress bar.

### Lesson Browser
Browse all available lessons with categories, difficulty levels, and time estimates.

### Interactive Lesson Viewer
Follow step-by-step lessons with code examples, explanations, and practice tasks.

## 🛠️ Development

### Prerequisites
- Node.js (v14 or higher)
- VSCode (v1.64.0 or higher)

### Setup
```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install

# Build the extension
npm run webpack

# Package the extension
npm run package
```

### Project Structure
```
vla-extension/
├── src/
│   ├── components/          # React components
│   │   ├── WelcomeScreen.tsx
│   │   ├── LessonList.tsx
│   │   ├── LessonViewer.tsx
│   │   └── LeftPanel.tsx
│   ├── data/
│   │   └── lessons.ts       # Lesson content
│   ├── types/
│   │   └── lesson.ts        # TypeScript interfaces
│   ├── providers/
│   │   └── left-webview-provider.tsx
│   ├── extension.ts         # Extension entry point
│   └── constant.ts
├── script/
│   └── left-webview-provider.css  # Styling
└── package.json
```

## 🎯 Commands

- `Vibe Learning: Start Lesson` - Open the Vibe Learning panel
- `Vibe Learning: Continue Learning` - Continue your last lesson

## ⚙️ Configuration

The extension automatically saves your progress using VSCode's global state. Your progress persists across sessions.

## 🤝 Contributing

Contributions are welcome! Here are some ways you can contribute:

1. **Add New Lessons**: Create lessons for new programming languages or topics
2. **Improve Existing Content**: Enhance explanations or add more examples
3. **Report Bugs**: Open an issue if you find any problems
4. **Suggest Features**: Share ideas for new features

## 📝 Adding Custom Lessons

You can add your own lessons by editing `src/data/lessons.ts`:

```typescript
{
    id: 'your-lesson-id',
    title: 'Your Lesson Title',
    description: 'Lesson description',
    category: 'Category Name',
    difficulty: 'beginner', // or 'intermediate', 'advanced'
    duration: 30, // in minutes
    totalSteps: 5,
    steps: [
        {
            id: 'step-1',
            title: 'Step Title',
            content: 'Step explanation...',
            codeExample: 'console.log("Hello World");',
            language: 'javascript',
            task: 'Practice task description',
            completed: false
        }
        // ... more steps
    ]
}
```

## 🐛 Known Issues

- None at the moment! Report issues on GitHub.

## 📜 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**VibeLearning Team**

## 🙏 Acknowledgments

- Built with React and TypeScript
- Inspired by interactive learning platforms
- Designed for the VSCode community

---

**Happy Learning! 🚀**

Start your programming journey today with Vibe Learning!
