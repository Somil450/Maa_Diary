let selectedType = "maid";

document.querySelectorAll(".type-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".type-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    selectedType = card.dataset.type;
  });
});

document.getElementById("saveWorker").addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const salary = document.getElementById("salary").value;
  const startDate = document.getElementById("startDate").value;

  if (!name || !salary || !startDate) {
    alert("Saari details bharo");
    return;
  }

  const data = getData();
  const id = generateId();

  data.workers[id] = {
    id,
    name,
    type: selectedType,
    salary: Number(salary),
    startDate,
    active: true
  };

  saveData(data);
  location.href = "workers.html";
});
