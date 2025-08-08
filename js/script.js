let tasks = [];

function validateInput(text, date) {
  if (!text || !date) {
    alert("Please insert form data correctly.");
    return false;
  }
  return true;
}

function addTask() {
  const text = document.getElementById("taskInput").value.trim();
  const date = document.getElementById("taskDate").value;

  if (!validateInput(text, date)) return;

  const task = { text, date };
  tasks.push(task);

  renderTasks(tasks);

  document.getElementById("taskInput").value = "";
  document.getElementById("taskDate").value = "";
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks(tasks);
}

function deleteAllTasks() {
  if (confirm("Hapus semua aktivitas?")) {
    tasks = [];
    renderTasks(tasks);
  }
}

function filterTasks() {
  const filterDate = document.getElementById("filterDate").value;
  if (!filterDate) {
    renderTasks(tasks);
  } else {
    const filtered = tasks.filter((task) => task.date === filterDate);
    renderTasks(filtered);
  }
}

function renderTasks(taskArray) {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  taskArray.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
            <span>${task.text} - ${task.date}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        `;
    list.appendChild(li);
  });
}
