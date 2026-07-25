// Import the express library to create our web server
const express = require('express');

// Import our tasks module
const tasks = require('./tasks');

// Create an instance of an Express application
const app = express();

// Set the port our server will run on
const PORT = 3000;

// ============ SETUP EJS ============
app.set('view engine', 'ejs');

// ============ MIDDLEWARE ============
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// ============ ADD SAMPLE DATA ============
tasks.addTask('Learn Node.js', 'Complete the Node.js tutorial');
tasks.addTask('Build Task Manager', 'Create the web app with Express');
tasks.addTask('Write Documentation', 'Create README and comments');

// ============ ROUTES ============

// GET / - Home page
app.get('/', (req, res) => {
    const allTasks = tasks.getAllTasks();
    const pendingTasks = allTasks.filter(task => task.status === 'pending');
    const completedTasks = allTasks.filter(task => task.status === 'completed');
    
    res.render('home', {
        pendingTasks: pendingTasks,
        completedTasks: completedTasks
    });
});

// GET /add - Show Add Task form
app.get('/add', (req, res) => {
    res.render('add');
});

// POST /add - Process Add Task form
app.post('/add', (req, res) => {
    const title = req.body.title;
    const description = req.body.description || '';
    
    if (!title || title.trim() === '') {
        res.send('Error: Task title is required! <a href="/add">Go back</a>');
        return;
    }
    
    tasks.addTask(title, description);
    res.redirect('/');
});

// ============ TASK DETAIL ROUTES ============

// GET /task/:id - Show task detail page
app.get('/task/:id', (req, res) => {
    // Get the ID from the URL parameters
    // The colon (:) in the route makes it a dynamic parameter
    const taskId = parseInt(req.params.id);
    
    // Find the task with this ID
    const task = tasks.getTaskById(taskId);
    
    // If task not found, show error page
    if (!task) {
        res.status(404).send(`
            <h1>Task Not Found</h1>
            <p>The task with ID ${taskId} does not exist.</p>
            <a href="/">← Back to Home</a>
        `);
        return;
    }
    
    // Render the detail.ejs template and pass the task data
    res.render('detail', {
        task: task
    });
});

// POST /task/:id/toggle - Toggle task status (pending <-> completed)
app.post('/task/:id/toggle', (req, res) => {
    const taskId = parseInt(req.params.id);
    
    // Toggle the task status
    const updatedTask = tasks.toggleTaskStatus(taskId);
    
    // If task not found, show error
    if (!updatedTask) {
        res.status(404).send('Task not found! <a href="/">Go home</a>');
        return;
    }
    
    console.log(`Task "${updatedTask.title}" status changed to: ${updatedTask.status}`);
    
    // Redirect back to the task detail page
    res.redirect(`/task/${taskId}`);
});

// POST /task/:id/delete - Delete a task
app.post('/task/:id/delete', (req, res) => {
    const taskId = parseInt(req.params.id);
    
    // Get the task info before deleting (for logging)
    const task = tasks.getTaskById(taskId);
    
    // Delete the task
    const deleted = tasks.deleteTask(taskId);
    
    // If task not found or delete failed
    if (!deleted) {
        res.status(404).send('Task not found! <a href="/">Go home</a>');
        return;
    }
    
    console.log(`Task "${task ? task.title : 'Unknown'}" deleted`);
    
    // Redirect back to home page
    res.redirect('/');
});

// ============ START SERVER ============
app.listen(PORT, () => {
    console.log(`Server is running!`);
    console.log(`Open your browser and go to: http://localhost:${PORT}`);
});