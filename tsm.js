let tasks = JSON.parse(localStorage.getItem("tasks"))|| [];
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index)=> {
        const li = document.createElement("li");
        li.innerHTML = `
        <span class="${task.done ? 'done' : ''}">${task.title}</span>
        <div class="actions">
        <button onClick="toggleTask(${index})" class="btn">✔</button>
        <button onclick="deleteTask(${index})" class="btn">❌</button>
        </div>
    `;
        taskList.appendChild(li);
    });
}
    // === Add new task ===
 addTaskBtn.addEventListener("click", ()  => {
    const title = taskInput.value.trim();
    if(title) {
    const newTask = {title, done: false};
    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    taskInput.value = "";
    }
    });

    //=== Toggle task completion ===
    function toggleTask(index){
    tasks[index].done = ! tasks[index].done;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    }

    function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    }
    //initial render
    renderTasks();