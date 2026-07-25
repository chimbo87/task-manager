/**
 * tasks.js
 * This file manages all task data and operations.
 * Since we're not using a database, we store tasks in memory.
 * Note: Data will reset when the server restarts.
 */

// Array to store all tasks
// Each task is an object with id, title, description, and status
let tasks = [];

// Counter to generate unique IDs for new tasks
let nextId = 1;

/**
 * Get all tasks
 * Returns the complete array of tasks
 */
const getAllTasks = () => {
    return tasks;
};

/**
 * Get a single task by its ID
 * @param {number} id - The ID of the task to find
 * @returns {object|null} The task object if found, or null if not found
 */
const getTaskById = (id) => {
    // Find the task with matching ID
    // The find() method returns the first matching element
    return tasks.find(task => task.id === id) || null;
};

/**
 * Add a new task
 * @param {string} title - The task title (required)
 * @param {string} description - The task description (optional)
 * @returns {object} The newly created task
 */
const addTask = (title, description) => {
    // Create a new task object
    const newTask = {
        id: nextId++,           // Assign unique ID then increment for next task
        title: title,           // Required title
        description: description || '', // Description (empty string if not provided)
        status: 'pending',      // Default status for new tasks
        createdAt: new Date()   // Timestamp when task was created
    };
    
    // Add the new task to our array
    tasks.push(newTask);
    
    // Return the created task
    return newTask;
};

/**
 * Delete a task by ID
 * @param {number} id - The ID of the task to delete
 * @returns {boolean} True if deleted, false if task not found
 */
const deleteTask = (id) => {
    // Find the index of the task with matching ID
    const index = tasks.findIndex(task => task.id === id);
    
    // If task not found (-1 means not found)
    if (index === -1) {
        return false;
    }
    
    // Remove the task from the array
    tasks.splice(index, 1);
    return true;
};

/**
 * Toggle task status between 'pending' and 'completed'
 * @param {number} id - The ID of the task to toggle
 * @returns {object|null} The updated task, or null if not found
 */
const toggleTaskStatus = (id) => {
    // Find the task
    const task = getTaskById(id);
    
    if (!task) {
        return null;
    }
    
    // Toggle the status
    if (task.status === 'pending') {
        task.status = 'completed';
    } else {
        task.status = 'pending';
    }
    
    return task;
};

// Export all functions so they can be used in other files
module.exports = {
    getAllTasks,
    getTaskById,
    addTask,
    deleteTask,
    toggleTaskStatus
};