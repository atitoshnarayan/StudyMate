let subjects = getData("studySubjects");

const subjectForm = document.getElementById("subjectForm");
const subjectName = document.getElementById("subjectName");
const subjectList = document.getElementById("subjectList");

function displaySubjects() {
    subjectList.innerHTML = "";

    document.getElementById("subjectCount").textContent =
        subjects.length + " subjects";

    if (subjects.length === 0) {
        subjectList.innerHTML = "<p class='empty-message'>No subjects added.</p>";
        return;
    }

    let tasks = getData("studyTasks");

    subjects.forEach(function(subject) {
        let count = tasks.filter(function(task) {
            return task.subject === subject.name;
        }).length;

        let card = document.createElement("div");
        card.className = "subject-card";

        let title = document.createElement("h3");
        title.textContent = subject.name;

        let info = document.createElement("p");
        info.textContent = count + " tasks assigned to this subject.";

        let remove = document.createElement("button");
        remove.className = "button small secondary";
        remove.textContent = "Delete Subject";

        remove.addEventListener("click", function() {
            deleteSubject(subject.id);
        });

        card.appendChild(title);
        card.appendChild(info);
        card.appendChild(remove);

        subjectList.appendChild(card);
    });
}

subjectForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = subjectName.value.trim();

    if (name === "") return;

    let exists = subjects.some(function(subject) {
        return subject.name.toLowerCase() === name.toLowerCase();
    });

    if (exists) {
        alert("Subject already exists.");
        return;
    }

    subjects.push({
        id: makeId(),
        name: name
    });

    saveData("studySubjects", subjects);
    subjectForm.reset();
    displaySubjects();
});

function deleteSubject(id) {
    let subject = subjects.find(function(item) {
        return item.id === id;
    });

    let tasks = getData("studyTasks");

    let hasTasks = tasks.some(function(task) {
        return task.subject === subject.name;
    });

    if (hasTasks) {
        alert("This subject has tasks. Delete those tasks first.");
        return;
    }

    if (confirm("Delete this subject?")) {
        subjects = subjects.filter(function(item) {
            return item.id !== id;
        });

        saveData("studySubjects", subjects);
        displaySubjects();
    }
}

displaySubjects();