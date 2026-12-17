let notes = getData("studyNotes");
let editingNoteId = null;

const noteForm = document.getElementById("noteForm");
const noteTitle = document.getElementById("noteTitle");
const noteText = document.getElementById("noteText");
const noteList = document.getElementById("noteList");

function displayNotes() {
    noteList.innerHTML = "";

    document.getElementById("noteCount").textContent =
        notes.length + " notes";

    if (notes.length === 0) {
        noteList.innerHTML = "<p class='empty-message'>No notes saved yet.</p>";
        return;
    }

    notes.forEach(function(note) {
        let card = document.createElement("div");
        card.className = "note-card";

        let title = document.createElement("h3");
        title.textContent = note.title;

        let content = document.createElement("p");
        content.textContent = note.text;

        let date = document.createElement("p");
        date.className = "task-meta";
        date.textContent = "Saved: " + note.date;

        let edit = document.createElement("button");
        edit.className = "button small secondary";
        edit.textContent = "Edit";

        edit.addEventListener("click", function() {
            editNote(note.id);
        });

        let remove = document.createElement("button");
        remove.className = "button small";
        remove.textContent = "Delete";

        remove.addEventListener("click", function() {
            deleteNote(note.id);
        });

        let buttons = document.createElement("div");
        buttons.className = "button-row";

        buttons.appendChild(edit);
        buttons.appendChild(remove);

        card.appendChild(title);
        card.appendChild(content);
        card.appendChild(date);
        card.appendChild(buttons);

        noteList.appendChild(card);
    });
}

noteForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let title = noteTitle.value.trim();
    let text = noteText.value.trim();

    if (title === "" || text === "") return;

    if (editingNoteId === null) {
        notes.push({
            id: makeId(),
            title: title,
            text: text,
            date: new Date().toLocaleDateString()
        });

    } else {
        notes = notes.map(function(note) {
            if (note.id === editingNoteId) {
                note.title = title;
                note.text = text;
            }

            return note;
        });

        editingNoteId = null;

        document.getElementById("noteFormHeading").textContent = "Create a Note";
        document.getElementById("saveNoteButton").textContent = "Save Note";
        document.getElementById("cancelNoteEdit").classList.add("hidden");
    }

    saveData("studyNotes", notes);
    noteForm.reset();
    displayNotes();
});

function editNote(id) {
    let note = notes.find(function(item) {
        return item.id === id;
    });

    if (note) {
        editingNoteId = id;

        noteTitle.value = note.title;
        noteText.value = note.text;

        document.getElementById("noteFormHeading").textContent = "Edit Note";
        document.getElementById("saveNoteButton").textContent = "Update Note";
        document.getElementById("cancelNoteEdit").classList.remove("hidden");

        window.scrollTo(0, 0);
    }
}

function deleteNote(id) {
    if (confirm("Delete this note?")) {
        notes = notes.filter(function(note) {
            return note.id !== id;
        });

        saveData("studyNotes", notes);
        displayNotes();
    }
}

document.getElementById("cancelNoteEdit").addEventListener("click", function() {
    editingNoteId = null;
    noteForm.reset();

    document.getElementById("noteFormHeading").textContent = "Create a Note";
    document.getElementById("saveNoteButton").textContent = "Save Note";
    this.classList.add("hidden");
});

displayNotes();