let tasks = [];
let showOnlyPending = false;

const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");

document.getElementById("addTask").onclick = addTask;
document.getElementById("clearBtn").onclick = clearAll;
document.getElementById("filterBtn").onclick = toggleFilter;

function addTask() {
    if (taskInput.value === "" || dateInput.value === "") {
        alert("Task dan tanggal wajib diisi!");
        return;
    }

    tasks.push({
        title: taskInput.value,
        date: dateInput.value,
        done: false
    });

    taskInput.value = "";
    dateInput.value = "";
    render();
}

function render() {
    taskList.innerHTML = "";

    const data = showOnlyPending
        ? tasks.filter(t => !t.done)
        : tasks;

    if (data.length === 0) {
        taskList.innerHTML = `
            <tr>
                <td colspan="4" class="no-data">No task available</td>
            </tr>
        `;
        return;
    }

    data.forEach((task, index) => {
        taskList.innerHTML += `
            <tr>
                <td>${task.title}</td>
                <td>${task.date}</td>
                <td>
                    <span class="badge ${task.done ? "done" : "todo"}">
                        ${task.done ? "Done" : "Todo"}
                    </span>
                </td>
                <td>
                    <button class="btn finish" onclick="markDone(${index})">✔</button>
                    <button class="btn remove" onclick="removeTask(${index})">✖</button>
                </td>
            </tr>
        `;
    });
}

function markDone(index) {
    tasks[index].done = !tasks[index].done;
    render();
}

function removeTask(index) {
    tasks.splice(index, 1);
    render();
}

function clearAll() {
    if (confirm("Yakin ingin menghapus semua task?")) {
        tasks = [];
        render();
    }
}

function toggleFilter() {
    showOnlyPending = !showOnlyPending;
    document.getElementById("filterBtn").innerText =
        showOnlyPending ? "Show All" : "Filter";
    render();
}
