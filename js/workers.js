// ================== INIT ==================
const list = document.getElementById("workerList");
loadWorkers();

// ================== ADD WORKER ==================
function addWorker() {
  const name = document.getElementById("wName").value.trim();
  const type = document.getElementById("wType").value;
  const salary = document.getElementById("wSalary").value;
  const start = document.getElementById("wStart").value;

  if (!name || !salary || !start) {
    alert("Sab details bharo");
    return;
  }

  const data = getData();
  const id = "w_" + Date.now();

  data.workers[id] = {
    id: id,
    name: name,
    type: type,
    salary: Number(salary),
    startDate: start,
    active: true
  };

  saveData(data);

  // reset form
  document.getElementById("wName").value = "";
  document.getElementById("wSalary").value = "";
  document.getElementById("wStart").value = "";

  loadWorkers();
}

// ================== LOAD WORKERS ==================
function loadWorkers() {
  list.innerHTML = "";
  const data = getData();

  const workers = Object.values(data.workers || {});
  if (workers.length === 0) {
    list.innerHTML = `<p class="empty">Abhi koi worker nahi hai</p>`;
    return;
  }

  workers.forEach(w => {
    const card = document.createElement("div");
    card.className = "card worker-card";

    card.innerHTML = `
      <div class="worker-top">
        <div>
          <strong>${w.name}</strong><br>
          <small>${label(w.type)} • From ${formatDate(w.startDate)}</small><br>
          💰 ₹${w.salary}
        </div>

        <label class="toggle">
          <input type="checkbox" ${w.active ? "checked" : ""}
            onchange="toggleWorker('${w.id}')">
          <span></span>
        </label>
      </div>

      <div class="worker-actions">
        <button class="small" onclick="openWorker('${w.id}')">Open</button>
        <button class="small danger" onclick="removeWorker('${w.id}')">Remove</button>
      </div>
    `;

    list.appendChild(card);
  });
}

// ================== ACTIONS ==================
function toggleWorker(id) {
  const data = getData();
  if (!data.workers[id]) return;

  data.workers[id].active = !data.workers[id].active;
  saveData(data);
}

function removeWorker(id) {
  if (!confirm("Remove worker permanently?")) return;

  const data = getData();
  delete data.workers[id];
  saveData(data);
  loadWorkers();
}

function openWorker(id) {
  location.href = `worker.html?id=${id}`;
}

// ================== HELPERS ==================
function label(t) {
  if (t === "maid") return "Maid / Cook";
  if (t === "cleaner") return "Cleaner";
  if (t === "milk") return "Milkman";
  return "Other Worker";
}
