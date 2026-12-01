export let tasks = [];
let nextId = 1;

export function addTask(title) {
const newTask = {
id: nextId(),
title: title,
completed: false
    };

tasks.push(newTask);
nextId = nextId + 1;
}


export function toggleTask(taskId) {
tasks = tasks.map(function (task) {
if (task.id === taskId) {
return {...task,completed: !task.completed};
}
return task;

    });

}


export function editTask(taskId, newTitle) {
tasks = tasks.map(function (task) {
if (task.id === taskId) {
return {...task,title: newTitle};
}
return task;

    });
}


export function deleteTask(taskId) {
tasks = tasks.filter(function (task) {
    return task.id !== taskId;
});

}


export function getTaskStats() {
  return tasks.reduce(
    function (stats, task) {
      stats.total = stats.total + 1;
      if (task.completed) {
        stats.completed = stats.completed + 1;
      } else {
        stats.pending = stats.pending + 1;
      }
      return stats;
    },
    { total: 0, completed: 0, pending: 0 }
  );
}
