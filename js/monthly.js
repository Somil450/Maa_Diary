// ===== MONTHLY SUMMARY (BANK STYLE) =====

const data = getData();
const list = document.getElementById("summaryList");

// Current month (YYYY-MM)
const currentMonth = today().slice(0, 7);

list.innerHTML = "";

// If no workers
if (!data.workers || Object.keys(data.workers).length === 0) {
  list.innerHTML = `<p style="text-align:center;color:#777">
    Koi worker add nahi hai
  </p>`;
}

// Loop workers
Object.values(data.workers).forEach(worker => {

  // Skip inactive workers (important)
  if (worker.active === false) return;

  let paid = 0;

  // Calculate paid amount for this month
  data.payments.forEach(p => {
    if (
      p.workerId === worker.id &&
      p.date &&
      p.date.startsWith(currentMonth)
    ) {
      paid += Number(p.amount || 0);
    }
  });

  const salary = Number(worker.salary || 0);
  const pending = Math.max(salary - paid, 0);

  // Create card
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div style="margin-bottom:6px">
      <strong>${worker.name}</strong><br>
      <small style="color:#777">
        ${labelType(worker.type)} • From ${formatDate(worker.startDate)}
      </small>
    </div>

    <div class="bank-row">
      <span>Monthly Salary</span>
      <span>₹${salary}</span>
    </div>

    <div class="bank-row">
      <span>Paid</span>
      <span style="color:#1b7f3a">₹${paid}</span>
    </div>

    <div class="bank-row">
      <span>Pending</span>
      <span style="color:#b42318">₹${pending}</span>
    </div>
  `;

  list.appendChild(card);
});

// ===== HELPERS =====
function labelType(t) {
  if (t === "maid") return "Maid / Cook";
  if (t === "milk") return "Milkman";
  if (t === "cleaner") return "Cleaner";
  return "Other Worker";
}
