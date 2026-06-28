const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');   

addTaskButton.addEventListener('click', addTask);

function addTask() {
    const taskText = taskInput.value;
    
    if (taskText.trim() === " ") {
        return;
    }

    const li=document.createElement("li");
    const span = document.createElement("span");
    span.textContent = taskText;
   
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "❌";

    deleteButton.className = "delete-btn";

    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    taskInput.value = "";

    deleteButton.addEventListener('click', function() {
        li.remove();
    });
}