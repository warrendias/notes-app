const noteInput = document.getElementById("noteText");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

// Load saved notes
document.addEventListener("DOMContentLoaded", loadNotes);

addBtn.addEventListener("click", () => {
    const text = noteInput.value.trim();
    if (text === "") return;

    const note = {
        id: Date.now(),
        content: text
    };

    saveNote(note);
    addNoteToDOM(note);
    noteInput.value = "";
});

// Save note to localStorage
function saveNote(note) {
    const notes = getNotes();
    notes.push(note);
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Get notes from localStorage
function getNotes() {
    return JSON.parse(localStorage.getItem("notes")) || [];
}

// Display notes when app loads
function loadNotes() {
    const notes = getNotes();
    notes.forEach(note => addNoteToDOM(note));
}

// Add note element to page
function addNoteToDOM(note) {
    const div = document.createElement("div");
    div.classList.add("note");
    div.setAttribute("data-id", note.id);
    div.innerHTML = `
        <button class="delete-btn">X</button>
        <p>${note.content}</p>
    `;

    // Delete note button
    div.querySelector(".delete-btn").addEventListener("click", () => {
        deleteNote(note.id);
        div.remove();
    });

    notesContainer.appendChild(div);
}

// Delete note from localStorage
function deleteNote(id) {
    let notes = getNotes();
    notes = notes.filter(note => note.id !== id);
    localStorage.setItem("notes", JSON.stringify(notes));
}
