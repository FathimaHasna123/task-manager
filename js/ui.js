import { tasks, getTaskStats } from "./taskService.js";


export function renderTasks(currentFilter, onToggle, onEdit, onDelete) {
  const taskList = document.getElementById("taskList");
  const emptyMessage = document.getElementById("emptyMessage");

  taskList.innerHTML = "";


let visibleTasks = tasks;
if (currentFilter === "completed") {
visibleTasks = tasks.filter(function (task) {
return task.completed === true;
    });
  } else if (currentFilter === "pending") {
    visibleTasks = tasks.filter(function (task) {
      return task.completed === false;
    });
  }


  if (visibleTasks.length === 0) {
    emptyMessage.style.display = "block";
    if (tasks.length === 0) {
      emptyMessage.textContent = "No tasks added yet. Add your first task!";
    } else {
      emptyMessage.textContent = "No tasks found for this filter.";
    }
    return;
  }

  emptyMessage.style.display = "none";

  
  visibleTasks.forEach(function (task) {
    const { id, title, completed } = task;

    const li = document.createElement("li");
    li.className = completed ? "task-item completed" : "task-item";

    const titleSpan = document.createElement("span");
    titleSpan.className = "task-title";
    titleSpan.textContent = title; // സുരക്ഷയ്ക്കായി textContent

    const completeBtn = document.createElement("button");
    completeBtn.textContent = completed ? "Undo" : "Complete";
    completeBtn.addEventListener("click", function () {
      onToggle(id);
    });

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", function () {
      onEdit(id, title);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      onDelete(id);
    });

    li.appendChild(titleSpan);
    li.appendChild(completeBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

export function renderStats() {
  const stats = getTaskStats();
  document.getElementById("totalCount").textContent = stats.total;
  document.getElementById("completedCount").textContent = stats.completed;
  document.getElementById("pendingCount").textContent = stats.pending;
}