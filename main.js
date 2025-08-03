
const input = document.querySelector("[type='text']");
const submit = document.querySelector("[type='submit']");
const tasksDiv = document.querySelector(".tasks");
const btnDeleteAll = document.querySelector(".delall");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

submit.onclick = () => {
    if (input.value.trim()) {
        tasks.push({ id: Date.now(), title: input.value, completed: false });
        input.value = "";
        updateUI();
    }
};

tasksDiv.onclick = (e) => {
    const id = e.target.closest(".task")?.dataset.id;
    if (!id) return;

    if (e.target.classList.contains("del")) {
        tasks = tasks.filter(t => t.id != id);
    } else if (e.target.classList.contains("task")) {
        tasks = tasks.map(t => t.id == id ? { ...t, completed: !t.completed } : t);
    }
    updateUI();
};

btnDeleteAll.onclick = () => {
    tasks = [];
    updateUI();
};

function updateUI() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    tasksDiv.innerHTML = tasks.map(task => `
        <div class="task${task.completed ? " done" : ""}" data-id="${task.id}">
        ${task.title}
        <span class="del" title="Delete">Delete</span>
        </div>
    `).join("");
}

// DarkMode
let darkMode = document.querySelector(".fa-moon");
darkMode.onclick = function () {
    document.documentElement.classList.toggle("dark");
    if (document.documentElement.classList.contains("dark")) {
        window.localStorage.setItem("dark", "done");
        darkMode.setAttribute("aria-pressed", "true");
    }else {
        window.localStorage.setItem("dark", "notdone");
        darkMode.setAttribute("aria-pressed", "false");
    }
}
if (window.localStorage.getItem("dark") === "done") {
    document.documentElement.classList.add("dark");
    darkMode.setAttribute("aria-pressed", "true");
}
