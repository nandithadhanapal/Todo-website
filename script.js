// ======================
// STATE
// ======================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// ======================
// DOM ELEMENTS
// ======================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

// ======================
// SAVE TO LOCAL STORAGE
// ======================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ======================
// RENDER TASKS
// ======================

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = task.completed
            ? "task completed"
            : "task";

        li.innerHTML = `
            <span class="task-text">${task.text}</span>

            <div class="task-actions">

                <button
                class="complete-btn"
                data-action="toggle"
                data-id="${task.id}">
                ✓
                </button>

                <button
                class="edit-btn"
                data-action="edit"
                data-id="${task.id}">
                Edit
                </button>

                <button
                class="delete-btn"
                data-action="delete"
                data-id="${task.id}">
                Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

}

// ======================
// CREATE TASK
// ======================

taskForm.addEventListener("submit", function(e){

    e.preventDefault();

    const text = taskInput.value.trim();

    if(text === "") return;

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskInput.value = "";

});

// ======================
// EVENT DELEGATION
// ======================

taskList.addEventListener("click", function(e){

    const action = e.target.dataset.action;

    const id = Number(e.target.dataset.id);

    if(!action) return;

    if(action === "toggle"){
        toggleTask(id);
    }

    if(action === "edit"){
        editTask(id);
    }

    if(action === "delete"){
        deleteTask(id);
    }

});

// ======================
// TOGGLE COMPLETE
// ======================

function toggleTask(id){

    tasks = tasks.map(task =>

        task.id === id
        ? {...task, completed: !task.completed}
        : task

    );

    saveTasks();

    renderTasks();

}

// ======================
// EDIT TASK
// ======================

function editTask(id){

    const task = tasks.find(task => task.id === id);

    const updatedText = prompt(
        "Edit Task",
        task.text
    );

    if(
        updatedText === null ||
        updatedText.trim() === ""
    ){
        return;
    }

    task.text = updatedText.trim();

    saveTasks();

    renderTasks();

}

// ======================
// DELETE TASK
// ======================

function deleteTask(id){

    tasks = tasks.filter(
        task => task.id !== id
    );

    saveTasks();

    renderTasks();

}

// ======================
// FILTERING
// ======================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter =
            button.dataset.filter;

        renderTasks();

    });

});

// ======================
// INITIAL LOAD
// ======================

renderTasks();