let tasks = getData("studyTasks");
let editingTaskId = null;

const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskSubject = document.getElementById("taskSubject");
const taskPriority = document.getElementById("taskPriority");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const taskFilter = document.getElementById("taskFilter");

function loadSubjects() {
    let subjects = getData("studySubjects");
    taskSubject.innerHTML = "";

    subjects.forEach(function(subject) {
        let option = document.createElement("option");
        option.value = subject.name;
        option.textContent = subject.name;
        taskSubject.appendChild(option);
    });

    if (subjects.length === 0) {
        taskSubject.innerHTML = "<option value=''>Add a subject first</option>";
    }
}

function displayTasks() {
    taskList.innerHTML = "";

    let filtered = tasks.filter(function(task) {
        if (taskFilter.value === "Pending") {
            return !task.completed;
        }

        if (taskFilter.value === "Completed") {
            return task.completed;
        }

        return true;
    });

    if (filtered.length === 0) {
        taskList.innerHTML = "<p class='empty-message'>No tasks found.</p>";
        return;
    }

    filtered.forEach(function(task) {
        let item = document.createElement("div");
        item.className = "task-item";

        let left = document.createElement("div");
        left.className = "task-left";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        let details = document.createElement("div");

        let title = document.createElement("p");
        title.className = task.completed ? "task-title completed-text" : "task-title";
        title.textContent = task.title;

        let meta = document.createElement("p");
        meta.className = "task-meta";
        meta.textContent = task.subject + " | Due: " + (task.date || "Not set");

        let priority = document.createElement("span");
        priority.className = "priority " + task.priority;
        priority.textContent = task.priority + " Priority";

        details.appendChild(title);
        details.appendChild(meta);
        details.appendChild(priority);

        left.appendChild(checkbox);
        left.appendChild(details);

        let actions = document.createElement("div");
        actions.className = "task-actions";

        let edit = document.createElement("button");
        edit.className = "button small secondary";
        edit.textContent = "Edit";
        edit.type = "button";

        edit.addEventListener("click", function() {
            editTask(task.id);
        });

        let remove = document.createElement("button");
        remove.className = "button small";
        remove.textContent = "Delete";
        remove.type = "button";

        remove.addEventListener("click", function() {
            deleteTask(task.id);
        });

        actions.appendChild(edit);
        actions.appendChild(remove);

        item.appendChild(left);
        item.appendChild(actions);

        taskList.appendChild(item);
    });
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let title = taskTitle.value.trim();

    if (title === "") return;

    if (taskSubject.value === "") {
        alert("Please add a subject first.");
        return;
    }

    if (editingTaskId === null) {
        let newTask = {
            id: makeId(),
            title: title,
            subject: taskSubject.value,
            priority: taskPriority.value,
            date: taskDate.value,
            completed: false
        };

        tasks.push(newTask);

    } else {
        tasks = tasks.map(function(task) {
            if (task.id === editingTaskId) {
                task.title = title;
                task.subject = taskSubject.value;
                task.priority = taskPriority.value;
                task.date = taskDate.value;
            }

            return task;
        });

        editingTaskId = null;
        document.getElementById("formHeading").textContent = "Add a New Task";
        document.getElementById("saveTaskButton").textContent = "Add Task";
        document.getElementById("cancelEditButton").classList.add("hidden");
    }

    saveData("studyTasks", tasks);
    taskForm.reset();
    taskPriority.value = "Medium";
    displayTasks();
});

function editTask(id) {
    let task = tasks.find(function(item) {
        return item.id === id;
    });

    if (task) {
        editingTaskId = id;
        taskTitle.value = task.title;
        taskSubject.value = task.subject;
        taskPriority.value = task.priority;
        taskDate.value = task.date;

        document.getElementById("formHeading").textContent = "Edit Task";
        document.getElementById("saveTaskButton").textContent = "Update Task";
        document.getElementById("cancelEditButton").classList.remove("hidden");

        window.scrollTo(0, 0);
    }
}

function deleteTask(id) {
    if (confirm("Delete this task?")) {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

        saveData("studyTasks", tasks);
        displayTasks();
    }
}

function toggleTask(id) {
    tasks = tasks.map(function(task) {
        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveData("studyTasks", tasks);
    displayTasks();
}

document.getElementById("cancelEditButton").addEventListener("click", function() {
    editingTaskId = null;
    taskForm.reset();
    taskPriority.value = "Medium";

    document.getElementById("formHeading").textContent = "Add a New Task";
    document.getElementById("saveTaskButton").textContent = "Add Task";
    this.classList.add("hidden");
});

taskFilter.addEventListener("change", displayTasks);

loadSubjects();
displayTasks();