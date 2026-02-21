const data = getData();
data.notes ||= {};

const input = document.getElementById("noteInput");
const list = document.getElementById("notesList");

renderNotes();

/* ---------- ADD NOTE ---------- */
function addNote(){
  const text = input.value.trim();
  if(!text) return alert("Kuch likho pehle");

  const date = today();
  data.notes[date] ||= [];

  data.notes[date].push({
    id: Date.now(),
    text,
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    })
  });

  saveData(data);
  input.value = "";
  renderNotes();
}

/* ---------- RENDER NOTES ---------- */
function renderNotes(){
  list.innerHTML = "";

  const dates = Object.keys(data.notes).sort().reverse();

  if(dates.length === 0){
    list.innerHTML = `<p class="empty">Abhi koi note nahi hai</p>`;
    return;
  }

  dates.forEach(date=>{
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `<strong>${formatDate(date)}</strong>`;

    data.notes[date].forEach(n=>{
      const div = document.createElement("div");
      div.className = "note-bubble";

      div.innerHTML = `
        <div class="note-text">${n.text}</div>
        <div class="note-meta">${n.time}</div>
        <div class="note-actions">
          <button onclick="editNote('${date}',${n.id})">Edit</button>
          <button class="danger" onclick="deleteNote('${date}',${n.id})">Delete</button>
        </div>
      `;

      card.appendChild(div);
    });

    list.appendChild(card);
  });
}

/* ---------- EDIT ---------- */
function editNote(date, id){
  const note = data.notes[date].find(n=>n.id===id);
  if(!note) return;

  input.value = note.text;
  deleteNote(date, id, false);
}

/* ---------- DELETE ---------- */
function deleteNote(date, id, ask=true){
  if(ask && !confirm("Delete note?")) return;

  data.notes[date] = data.notes[date].filter(n=>n.id!==id);
  if(data.notes[date].length === 0) delete data.notes[date];

  saveData(data);
  renderNotes();
}
