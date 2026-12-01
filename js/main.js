import { addTask, toggleTask, editTask, deleteTask } from "./taskService.js";
import { renderTasks, renderStats } from "./ui.js";
import { fetchDailyQuote } from "./quoteService.js";



let currentFilter = "all";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const errorMessage = document.getElementById("errorMessage");

function updateScreen() {
  renderTasks(currentFilter, handleToggle, handleEdit, handleDelete);
  renderStats();
}

function handleToggle(taskId) {
  toggleTask(taskId);
  updateScreen();
}

function handleEdit(taskId, oldTitle) {
  const updated = prompt("Edit task name:", oldTitle);
  if (updated === null) {
    return;
  }
  const cleanTitle = updated.trim();
  if (cleanTitle === "") {
    errorMessage.textContent = "Task name cannot be empty.";
    return;
  }
  errorMessage.textContent = "";
  editTask(taskId, cleanTitle);
  updateScreen();
}

function handleDelete(taskId) {
  const isConfirmed = confirm("Do you want to delete this task?");
  if (isConfirmed) {
    deleteTask(taskId);
    updateScreen();
  }
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const cleanTitle = taskInput.value.trim();

  if (cleanTitle === "") {
    errorMessage.textContent = "Please enter a task before adding.";
    taskInput.focus();
    return;
  }

  errorMessage.textContent = "";
  addTask(cleanTitle);
  taskInput.value = "";
  taskInput.focus();
  updateScreen();
});

// Filter buttons
document.getElementById("filterAll").addEventListener("click", function () {
  currentFilter = "all";
  updateScreen();
});

document.getElementById("filterCompleted").addEventListener("click", function () {
  currentFilter = "completed";
  updateScreen();
});

document.getElementById("filterPending").addEventListener("click", function () {
  currentFilter = "pending";
  updateScreen();
});


updateScreen();
fetchDailyQuote();