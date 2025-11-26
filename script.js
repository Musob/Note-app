// =======================================
// GLOBAL
// =======================================
let notes = [];
let editNoteId = null;


// =======================================
// LOAD + SAVE
// =======================================
function loadNotes() {
	const saved = localStorage.getItem("quickNotes");
	return saved ? JSON.parse(saved) : [];
}

function saveNotes() {
	localStorage.setItem("quickNotes", JSON.stringify(notes));
	renderNotes();
}

// backward-compatibility alias (agar HTML hali eski nomni chaqirsa)
function openNoteDialog() {
  openAddDialog();
}



// =======================================
// CRUD — ADD OR UPDATE
// =======================================
function saveNote(event) {
	event.preventDefault();

	const title = document.getElementById("noteTitle").value.trim();
	const content = document.getElementById("noteContent").value.trim();

	if (!title || !content) return;

	// UPDATE MODE
	if (editNoteId) {
		notes = notes.map(n =>
			n.id === editNoteId ? { ...n, title, content } : n
		);

		editNoteId = null; 
		closeNoteDialog();
		saveNotes();
		return;
	}

	// ADD MODE
	const newNote = {
		id: Date.now().toString(),
		title,
		content
	};
	notes.unshift(newNote);

	closeNoteDialog();
	saveNotes();
}


function filterNotes() {
	const query = document.getElementById("searchInput").value.toLowerCase();

	const filtered = notes.filter(n => 
		n.title.toLowerCase().includes(query) || 
		n.content.toLowerCase().includes(query)
	);

	renderFilteredNotes(filtered);
}

function renderFilteredNotes(filteredNotes) {
	const box = document.getElementById("notesContainer");

	if (filteredNotes.length === 0) {
		box.innerHTML = `<div class="empty-state">
			<h2>No matching notes</h2>
			<p>Try another search term!</p>
		</div>`;
		return;
	}

	box.innerHTML = filteredNotes
		.map(
			n => `
		<div class="note-card" style="background: ${n.color}">
			<h3>${n.title}</h3>
			<p>${n.content}</p>

			<div style="display:flex; justify-content:flex-end; gap:10px; margin-top:10px;">
				<button class="save-btn" style="padding:5px 12px;" onclick="openEditDialog('${n.id}')">Edit</button>
				<button class="cancel-btn" style="padding:5px 12px;" onclick="deleteNote('${n.id}')">Delete</button>
			</div>
		</div>
	`
		)
		.join("");
}

// Search input event listener
document.addEventListener("DOMContentLoaded", () => {
	document.getElementById("searchInput").addEventListener("input", filterNotes);
});


// =======================================
// RENDER NOTES
// =======================================
function renderNotes() {
	const box = document.getElementById("notesContainer");

	if (notes.length === 0) {
		box.innerHTML = `
			<div class="empty-state">
				<h2>No notes yet</h2>
				<p>Create your first note to get started!</p>
				<button class="add-note-btn" onclick="openAddDialog()">+ Add Your First Note</button>
			</div>
		`;
		return;
	}

	box.innerHTML = notes
		.map(
			n => `
		<div class="note-card">
			<h3>${n.title}</h3>
			<p>${n.content}</p>

			<div style="display:flex; justify-content:flex-end; gap:10px; margin-top:10px;">
				<button class="save-btn" style="padding:5px 12px;" onclick="openEditDialog('${n.id}')">Edit</button>
				<button class="cancel-btn" style="padding:5px 12px;" onclick="deleteNote('${n.id}')">Delete</button>
			</div>
		</div>
	`
		)
		.join("");
}

function saveNote(event) {
	event.preventDefault();

	const title = document.getElementById("noteTitle").value.trim();
	const content = document.getElementById("noteContent").value.trim();
	const color = document.getElementById("noteColor").value; // Yangi qo‘shildi

	if (!title || !content) return;

	if (editNoteId) {
		notes = notes.map(n =>
			n.id === editNoteId ? { ...n, title, content, color } : n
		);
		editNoteId = null;
		closeNoteDialog();
		saveNotes();
		return;
	}

	const newNote = {
		id: Date.now().toString(),
		title,
		content,
		color
	};
	notes.unshift(newNote);

	closeNoteDialog();
	saveNotes();
}

function renderNotes() {
	const box = document.getElementById("notesContainer");

	if (notes.length === 0) {
		box.innerHTML = `
			<div class="empty-state">
				<h2>No notes yet</h2>
				<p>Create your first note to get started!</p>
				<button class="add-note-btn" onclick="openAddDialog()">+ Add Your First Note</button>
			</div>
		`;
		return;
	}

	box.innerHTML = notes
		.map(
			n => `
		<div class="note-card" style="background: ${n.color}">
			<h3>${n.title}</h3>
			<p>${n.content}</p>

			<div style="display:flex; justify-content:flex-end; gap:10px; margin-top:10px;">
				<button class="save-btn" style="padding:5px 12px;" onclick="openEditDialog('${n.id}')">Edit</button>
				<button class="cancel-btn" style="padding:5px 12px;" onclick="deleteNote('${n.id}')">Delete</button>
			</div>
		</div>
	`
		)
		.join("");
}



// =======================================
// DELETE
// =======================================
function deleteNote(id) {
	notes = notes.filter(n => n.id !== id);
	saveNotes();
}


// =======================================
// DIALOG CONTROL
// =======================================
function openAddDialog() {
	editNoteId = null;
	document.getElementById("dialogTitle").innerText = "Add New Note";
	document.getElementById("noteForm").reset();
	document.getElementById("noteDialog").showModal();
	document.getElementById("noteTitle").focus();
}

function openEditDialog(id) {
	editNoteId = id;

	const note = notes.find(n => n.id === id);

	document.getElementById("dialogTitle").innerText = "Edit Note";
	document.getElementById("noteTitle").value = note.title;
	document.getElementById("noteContent").value = note.content;

	document.getElementById("noteDialog").showModal();
	document.getElementById("noteTitle").focus();
}

function closeNoteDialog() {
	document.getElementById("noteDialog").close();
	document.getElementById("noteForm").reset();
	editNoteId = null;
}


// =======================================
// DARK MODE
// =======================================
function toggleTheme() {
	document.body.classList.toggle("dark");

	const mode = document.body.classList.contains("dark")
		? "dark"
		: "light";

	localStorage.setItem("themeMode", mode);
}

function loadTheme() {
	const mode = localStorage.getItem("themeMode");
	if (mode === "dark") {
		document.body.classList.add("dark");
	}
}


// =======================================
// INIT
// =======================================
document.addEventListener("DOMContentLoaded", () => {
	notes = loadNotes();
	loadTheme();
	renderNotes();

	document.getElementById("noteForm").addEventListener("submit", saveNote);

	document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);

	document.getElementById("noteDialog").addEventListener("click", (e) => {
		if (e.target === e.currentTarget) {
			closeNoteDialog();
		}
	});
});


// =======================================
// SHORTCUTS (optional: press N to add note)
// =======================================
document.addEventListener("keydown", (e) => {
	if (e.key === "n" && !document.getElementById("noteDialog").open) {
		openAddDialog();
	}


	
});
