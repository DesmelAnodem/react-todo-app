React To-Do List Application

A modern, responsive To-Do List application built with React.js, featuring state management with useReducer, localStorage persistence, and Tailwind CSS styling.
Author

Anodem Desmel  
Email: desmelanodem426@gmail.com
Features

    CRUD Operations: Create, Read, Update, and Delete tasks

    localStorage Persistence: Tasks are saved automatically and persist across sessions

    Task Filtering: Filter tasks by All, Pending, or Completed status

    Modern UI: Clean, responsive design with Tailwind CSS

    Accessible: Built with accessibility best practices (ARIA labels, keyboard navigation)

    Responsive: Works seamlessly on desktop, tablet, and mobile devices

    Modular Architecture: Well-organized, reusable components

Getting Started
Prerequisites

    Node.js  (v14 or higher)

    npm or yarn

Installation

    Clone or download this project

    Navigate to the project directory:

bash

cd todo-app

    Install dependencies:

bash

npm install

    Install Tailwind CSS (if not already configured):

bash

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

    Start the development server:

bash

npm start

    Open your browser and navigate to http://localhost:3000

Project Structure
Code

todo-app/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── Header.js       # App header with add task form
│   │   ├── Footer.js       # App footer
│   │   ├── TaskList.js     # Task list with filtering
│   │   └── TaskItem.js     # Individual task item
│   ├── reducers/
│   │   └── taskReducer.js  # State management logic
│   ├── hooks/
│   │   └── useLocalStorage.js  # Custom localStorage hook
│   ├── App.js              # Main application component
│   ├── index.js            # Application entry point
│   └── index.css           # Global styles & Tailwind directives
├── package.json            # Project dependencies
├── tailwind.config.js      # Tailwind configuration
└── README.md               # Documentation

Usage
Adding a Task

    Type your task in the input field at the top

    Click "Add Task" or press Enter

    The task will appear in the list below

Completing a Task

    Click the checkbox next to a task to mark it as complete

    Click again to mark it as incomplete

Editing a Task

    Click the edit icon (pencil) on any task

    Modify the text in the input field

    Click "Save" to confirm or "Cancel" to discard changes

Deleting a Task

    Click the delete icon (trash) on any task to remove it

Filtering Tasks

    Use the filter buttons (All, Pending, Completed) to view different task subsets

Optional Features (Commented Out)

The codebase includes placeholders for additional features that can be easily enabled:
Task Priority

Uncomment the priority-related code in:

    src/components/Header.js (priority selector)

    src/components/TaskItem.js (priority badge display)

    src/components/TaskList.js (priority filter)

Task Deadlines

Uncomment the deadline-related code in:

    src/components/Header.js (date picker)

    src/components/TaskItem.js (deadline display)

Clear Completed Tasks

Uncomment the "Clear Completed" button in src/App.js
Category Filtering

Uncomment the category filter UI in src/components/TaskList.js
Technologies Used

    React 18 – UI library

    useReducer – State management

    Tailwind CSS – Utility-first CSS framework

    localStorage API – Client-side data persistence

Code Quality

This project follows best practices:

    Clean, readable code with comprehensive comments

    Component-based architecture

    Separation of concerns (components, reducers, hooks)

    Accessible UI with ARIA labels

    Responsive design

    Error handling for localStorage operations

Contributing

This is a personal project, but suggestions and improvements are welcome.
License

This project is open source and available for educational purposes.
Contact

For questions or feedback, reach out to:

    Email: desmelanodem426@gmail.com

Happy Task Managing!