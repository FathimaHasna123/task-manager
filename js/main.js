import {tasks,addTask,editTask,deleteTask,toggleTask} from "./taskService.js";
import {renderTasks,renderStats} from "./ui.js";
import {fetchDailyQuote} from "./quoteService.js";


let currentFilter = "all";


const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");

const taskList = document.getElementById("taskList");

const errorMessage = document.getElementById("errorMessage");

const filterButtons = document.querySelectorAll(".filter-btn");


function refreshUI() {
    renderTasks(currentFilter);
    renderStats();

}


taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        errorMessage.textContent =
            "Please enter a task before adding.";
        taskInput.focus();
        return;

    }

    errorMessage.textContent = "";

    addTask(title);

    taskInput.value = "";

    refreshUI();

});


taskList.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    const action = button.dataset.action;

    const taskId = Number(button.dataset.id);

    const selectedTask = tasks.find(task => task.id === taskId);


    if (!selectedTask) {
        return;
    }

    if (action === "toggle") {
        toggleTask(taskId);
        refreshUI();
    }


    else if (action === "edit") {
        const updatedTitle = prompt(
            "Edit your task:",
            selectedTask.title
        );


        if (updatedTitle === null) {
            return;
        }


    
        const cleanTitle = updatedTitle.trim();

        if (cleanTitle === "") {
            alert("Task name cannot be empty.");
            return;

        }


        editTask(taskId, cleanTitle);
        refreshUI();

    }

    else if (action === "delete") {
        const confirmDelete = confirm(
            "Are you sure you want to delete this task?"
        );


        if (confirmDelete) {
            deleteTask(taskId);
            refreshUI();

        }
    }

});


filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(filterButton => {
            filterButton.classList.remove("active");

        });


        button.classList.add("active");
        renderTasks(currentFilter);

    });

});


function initializeApp() {
    refreshUI();
    fetchDailyQuote();

}

initializeApp();
