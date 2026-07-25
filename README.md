# Overview

This web application is a task management tool that allows users to create, track and organize their daily tasks through an interactive web interface. As a software engineer, I built this project to strengthen my understanding of server-side web development, specifically focusing on how web frameworks generate dynamic HTML pages based on user input and server-side logic.

The Task Manager web app is built using Node.js and Express.js. It provides a clean interface where users can add new tasks, view task details, mark tasks as complete or pending, and delete tasks. The application demonstrates the complete request-response cycle of a web application, from handling form submissions to rendering dynamic content using template engines.

**To start the test server on your computer:**
1. Ensure Node.js is installed on your system
2. Open a terminal and navigate to the project directory
3. Run `npm install` to install all dependencies
4. Run `node server.js` to start the server
5. Open your web browser and navigate to `http://localhost:3000`

The home page will be the first page you see when you open the application.

The primary purpose of writing this software was to gain practical experience with building a full-featured web application from scratch. I wanted to understand how web frameworks handle routing, process form data, manage application state and render dynamic HTML templates. This project has helped me develop skills in JavaScript, Express.js and server-side templating that are essential for modern web development.

[Software Demo Video] https://youtu.be/AjFLcD0xSmA

# Web Pages

**Home Page (`/`)** 
The home page displays all tasks organized into two sections: Pending Tasks and Completed Tasks. Each task is shown as a clickable card displaying the task title and a brief description if available. The page also shows statistics at the top including total task count, pending count, and completed count. Clicking on any task navigates the user to the detail page for that specific task. A prominent "Add New Task" button at the top of the page transitions the user to the add task form.

**Add Task Page (`/add`)**
This page contains a form with two input fields: a required Title field and an optional Description field. When the user submits the form, the data is sent to the server via a POST request. The server validates that a title was provided, creates a new task object with a unique ID and default status of "pending", and adds it to the in-memory task storage. The user is then redirected back to the home page where the new task appears. The page also includes a Cancel button that returns the user to the home page without saving any data.

**Task Detail Page (`/task/:id`)**
This page displays comprehensive information about a single task including its title, description, creation timestamp, and current status. The status is shown as a colored badge (orange for pending, green for completed). Two action buttons are available: "Mark Complete/Mark Pending" toggles the task status, and "Delete Task" removes the task entirely (with a confirmation dialog to prevent accidental deletion). After either action, the user is redirected to the appropriate page. A "Back to All Tasks" link at the top of the page transitions the user back to the home page.

# Development Environment

**Tools Used:**
- Visual Studio Code (code editor)
- Terminal/Command Prompt (running Node.js commands)
- Git (version control)
- GitHub (remote repository hosting)

**Programming Language and Libraries:**
- JavaScript (ES6) - Primary programming language
- Node.js - JavaScript runtime environment
- Express.js - Web framework for handling routes and HTTP requests
- EJS (Embedded JavaScript) - Templating engine for generating dynamic HTML

# Useful Websites

- [Express.js Official Documentation](https://expressjs.com/)
- [EJS Documentation](https://ejs.co/)
- [Node.js Documentation](https://nodejs.org/en/docs/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [W3Schools Node.js Tutorial](https://www.w3schools.com/nodejs/)
- [Stack Overflow](https://stackoverflow.com/)

# Future Work

- Integrate a database (SQLite or MongoDB) for persistent data storage
- Add user authentication so each user has their own task list
- Implement due dates with sorting and notification features
- Add task categories or tags for better organization
- Create search and filter functionality to find tasks quickly
- Add task priority levels (High, Medium, Low)
- Improve error handling with user-friendly messages
- Implement drag-and-drop for reordering tasks