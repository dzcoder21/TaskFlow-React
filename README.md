# TaskFlow – React To-Do Application

TaskFlow is a responsive To-Do List application built using React.js and Vite. It helps users organize and manage their daily tasks through a simple and interactive interface.

This project demonstrates React fundamentals, including reusable components, Props, State management, event handling, and dynamic rendering.

## 🚀 Live Demo

[View Live Application](YOUR_LIVE_DEMO_URL)

## 📸 Screenshots

Add your application screenshot here.

![TaskFlow React Screenshot](screenshots/taskflow-react.png)

## ✨ Features

- **Add Tasks:** Create new tasks easily.
- **Delete Tasks:** Remove unwanted tasks.
- **Complete Tasks:** Mark tasks as completed or active.
- **Filter Tasks:** Filter tasks using:
  - All Tasks
  - Active Tasks
  - Completed Tasks
- **Remaining Task Counter:** Displays the number of incomplete tasks.
- **Reusable Components:** Organized application using React components.
- **Responsive Design:** Works on desktop, tablet, and mobile devices.
- **Dynamic UI:** Automatically updates when React state changes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development and build tool |
| JavaScript ES6+ | Application logic |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| React Hooks | State management |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
taskflow-react/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── TaskForm.jsx
│   │   ├── FilterButtons.jsx
│   │   ├── TaskList.jsx
│   │   └── TaskItem.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── .gitignore
└── README.md
```

## 💻 Installation and Setup

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to the project folder**

```bash
cd taskflow-react
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open in browser**

Visit:

```text
http://localhost:5173/
```

## ⚛️ React Concepts Implemented

### 1. Components

The application is divided into reusable components:

- Header
- TaskForm
- FilterButtons
- TaskList
- TaskItem

### 2. Props

Props are used to pass data and functions between parent and child components.

Examples:
- `onAddTask`
- `onToggle`
- `onDelete`
- `currentFilter`

### 3. State Management

The `useState` Hook manages:

- Task list
- Current filter
- Input values

### 4. Event Handling

React event handlers are used to manage user interactions:

- `onClick`
- `onChange`
- `onSubmit`

### 5. Conditional Rendering

Displays appropriate messages when the task list is empty.

### 6. List Rendering

The `map()` method dynamically renders task items.

## 🧠 Key Learning Outcomes

Through this project, I learned:

- Creating React applications using Vite.
- Understanding functional components.
- Passing data using Props.
- Managing state using `useState`.
- Handling events in React.
- Rendering lists dynamically using `map()`.
- Implementing conditional rendering.
- Building reusable UI components.
- Organizing a React project structure.

## 🔮 Future Improvements

- Implement LocalStorage for persistent task management.
- Add task editing functionality.
- Add task priorities and due dates.
- Implement dark mode.
- Add search functionality.
- Improve UI animations.

## 👨‍💻 Author

**Siddhant Kumar**

GitHub: https://github.com/dzcoder21

---

⭐ If you like this project, feel free to explore the repository!

**Built with ❤️ using React.js and Vite.**