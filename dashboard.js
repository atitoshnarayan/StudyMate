function loadDashboard() {
    let tasks = getData("studyTasks");
    let subjects = getData("studySubjects");

    let completed = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    let pending = tasks.length - completed;

    let percentage = 0;

    if (tasks.length > 0) {
        percentage = Math.round((completed / tasks.length) * 100);
    }

    document.getElementById("totalTasks").textContent = tasks.length;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("totalSubjects").textContent = subjects.length;

    document.getElementById("progressText").textContent = percentage + "%";
    document.getElementById("progressBar").style.width = percentage + "%";

    let recent = document.getElementById("recentTasks");
    recent.innerHTML = "";

    if (tasks.length === 0) {
        recent.innerHTML = "<p class='empty-message'>No tasks added yet.</p>";
        return;
    }

    tasks.slice(-5).reverse().forEach(function(task) {
        let item = document.createElement("div");
        item.className = "task-item";

        let details = document.createElement("div");

        let title = document.createElement("p");
        title.className = "task-title";
        title.textContent = task.title;

        let status = document.createElement("p");
        status.className = "task-meta";
        status.textContent = task.completed ? "Completed" : "Pending";

        let priority = document.createElement("span");
        priority.className = "priority " + task.priority;
        priority.textContent = task.priority;

        details.appendChild(title);
        details.appendChild(status);

        item.appendChild(details);
        item.appendChild(priority);

        recent.appendChild(item);
    });
}

loadDashboard();