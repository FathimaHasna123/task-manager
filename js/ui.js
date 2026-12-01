import { tasks } from "./taskService.js";


export function renderTasks(currentFilter = "all") {

    const taskList = document.getElementById("taskList");
    const emptyMessage = document.getElementById("emptyMessage");

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }


    if (filteredTasks.length === 0) {
        if (tasks.length === 0) {
            emptyMessage.textContent = "No tasks yet. Add your first task!";
        } else {
            emptyMessage.textContent = "No tasks match this filter.";
        }
        emptyMessage.classList.remove("hidden");
        return;
    }

    emptyMessage.classList.add("hidden");


    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";
        if (task.completed) {
            li.classList.add("completed");
        }

        const title = document.createElement("span");
        title.className = "task-title";
        title.textContent = task.title;


        const actions = document.createElement("div");
        actions.className = "task-actions";


        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent = task.completed
            ? "Undo"
            : "Complete";

        completeButton.dataset.action = "toggle";
        completeButton.dataset.id = task.id;


        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.dataset.action = "edit";
        editButton.dataset.id = task.id;


     
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;


        actions.append(
            completeButton,
            editButton,
            deleteButton
        );


        li.append(title, actions);

        taskList.appendChild(li);

    });

}

export function renderStats() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.reduce(
        (count, task) => {

            if (task.completed) {
                return count + 1;
            }
            return count;

        },
        0
    );

    const pendingTasks = totalTasks - completedTasks;
    document.getElementById("totalTasks").textContent =
        totalTasks;

    document.getElementById("completedTasks").textContent =
        completedTasks;

    document.getElementById("pendingTasks").textContent =
        pendingTasks;

}
