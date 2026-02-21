const data = getData();
const workerSelect = document.getElementById("workerSelect");
const historyBox = document.getElementById("historyBox");

// ---------- LOAD WORKERS ----------
Object.values(data.workers).forEach(w => {
  const opt = document.createElement("option");
  opt.value = w.id;
  opt.innerText = w.name;
  workerSelect.appendChild(opt);
});

workerSelect.onchange = renderHistory;
renderHistory();

// ---------- RENDER HISTORY ----------
function renderHistory() {
  historyBox.innerHTML = "";
  const workerId = workerSelect.value;

  if (!workerId) return;

  const monthMap = {};

  // ---- Attendance ----
  Object.entries(data.attendance).forEach(([date, obj]) => {
    const att = obj[workerId];
    if (!att) return;

    const month = date.slice(0, 7);
    monthMap[month] ||= {};
    monthMap[month][date] ||= { att: att };
  });

  // ---- Payments ----
  data.payments.forEach(p => {
    if (p.workerId !== workerId) return;

    const month = p.date.slice(0, 7);
    monthMap[month] ||= {};
    monthMap[month][p.date] ||= {};
    monthMap[month][p.date].pay = p;
  });

  // ---- Render Month Cards ----
  Object.keys(monthMap).sort().reverse().forEach(month => {
    const monthCard = document.createElement("div");
    monthCard.className = "card";

    const dates = Object.keys(monthMap[month]).sort().reverse();

    let totalPaid = 0;
    dates.forEach(d => {
      if (monthMap[month][d].pay)
        totalPaid += Number(monthMap[month][d].pay.amount);
    });

    monthCard.innerHTML = `
      <div class="month-header" onclick="toggleMonth(this)">
        <strong>${formatMonth(month)}</strong>
        <span>${dates.length} din • ₹${totalPaid}</span>
      </div>
      <div class="month-body"></div>
    `;

    const body = monthCard.querySelector(".month-body");

    dates.forEach(date => {
      const d = monthMap[month][date];
      const row = document.createElement("div");
      row.className = "day-row";

      let attText = "";
      if (d.att) {
        if ("single" in d.att) {
          attText = d.att.single ? "✔ Aayi" : "❌ Nahi aayi";
        } else {
          attText =
            `${d.att.morning ? "✔ Subah" : "❌ Subah"} • 
             ${d.att.evening ? "✔ Shaam" : "❌ Shaam"}`;
        }
      }

      let payText = "";
      if (d.pay) {
        payText = `💰 ₹${d.pay.amount}`;
        if (d.pay.reason) payText += `<br>📝 ${d.pay.reason}`;
      }

      row.innerHTML = `
        <strong>${formatDate(date)}</strong><br>
        ${attText ? "📍 " + attText + "<br>" : ""}
        ${payText}
      `;

      body.appendChild(row);
    });

    historyBox.appendChild(monthCard);
  });
}

// ---------- TOGGLE ----------
function toggleMonth(el) {
  el.nextElementSibling.classList.toggle("show");
}

// ---------- HELPERS ----------
function formatMonth(m) {
  const [y, mo] = m.split("-");
  return new Date(y, mo - 1).toLocaleString("en-IN", {
    month: "long",
    year: "numeric"
  });
}
