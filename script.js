let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editingIndex = null;

const notesList = document.getElementById("notesList");
const popup = document.getElementById("popup");

const addBtn = document.getElementById("addBtn");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.getElementById("saveBtn");

const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const popupTitle = document.getElementById("popupTitle");

function openPopup(isEdit = false) {
    popup.classList.remove("hidden");

    if (isEdit) {
        popupTitle.innerText = "Edit Note";
    } else {
        popupTitle.innerText = "Add Note";
        noteTitle.value = "";
        noteContent.value = "";
        editingIndex = null;
    }
}

function closePopup() {
    popup.classList.add("hidden");
}

function renderNotes() {
    notesList.innerHTML = "";

    notes.forEach((note, index) => {
        const card = document.createElement("div");
        card.className = "note-card";

        card.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content.substring(0, 80)}...</p>

            <div class="card-actions">
                <button class="edit" onclick="editNote(${index})">Edit</button>
                <button class="delete" onclick="deleteNote(${index})">Delete</button>
            </div>
        `;

        notesList.appendChild(card);
    });
}

function saveNote() {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (!title) {
        alert("Title is required!");
        return;
    }

    if (editingIndex !== null) {
        // Update existing note
        notes[editingIndex] = { title, content };
    } else {
        // Add new note
        notes.push({ title, content });
    }

    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
    closePopup();
}

function editNote(index) {
    editingIndex = index;

    noteTitle.value = notes[index].title;
    noteContent.value = notes[index].content;

    openPopup(true);
}

function deleteNote(index) {
    if (confirm("Are you sure you want to delete this note?")) {
        notes.splice(index, 1);
        localStorage.setItem("notes", JSON.stringify(notes));
        renderNotes();
    }
}

// Event Listeners
addBtn.onclick = () => openPopup();
cancelBtn.onclick = closePopup;
saveBtn.onclick = saveNote;

// Initial load
renderNotes();
