export let tasks = [];

export function addTask(title) {

const newTask = {
id: Date.now(),
title: title,
completed: false
    };

tasks.push(newTask);
return newTask;
}



export function editTask(taskId, newTitle) {
tasks = tasks.map(task => {
if (task.id === taskId) {
return {...task,title: newTitle};
}
return task;

    });
}


export function deleteTask(taskId) {
tasks = tasks.filter(task => task.id !== taskId);

}



export function toggleTask(taskId) {
tasks = tasks.map(task => {
if (task.id === taskId) {

return {...task,completed: !task.completed};
}
return task;

    });

}
