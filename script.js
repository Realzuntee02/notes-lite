let noteInput = document.getElementById("noteInput");
let addBtn = document.getElementById("addBtn");
let notesDiv = document.getElementById("notes");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  notesDiv.innerHTML = "";

  if (notes.length === 0) {
    notesDiv.innerHTML = `<div class="noteCard">No notes yet. Add one above 👆</div>`;
    return;
  }

 for (let i = 0; i < notes.length; i++) {

  let card = document.createElement("div");
  card.className = "noteCard";

  let text = document.createElement("div");
  text.textContent = notes[i];

  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";

  delBtn.onclick = function () {
    notes.splice(i, 1);
    saveNotes();
    renderNotes();
  };

  card.appendChild(text);
  card.appendChild(delBtn);

  notesDiv.appendChild(card);
}
}

addBtn.onclick = function () {
  let text = noteInput.value.trim();

  if (text === "") {
    alert("Write something first.");
    return;
  }

  notes.unshift(text);   // newest first
  saveNotes();
  renderNotes();

  noteInput.value = "";
};

renderNotes();