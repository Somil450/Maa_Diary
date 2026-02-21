// ================= BASIC SETUP =================
const params = new URLSearchParams(location.search);
const id = params.get("id");

if (!id) alert("Worker not found");

const data = getData();
const worker = data.workers[id];
const todayDate = today();

document.getElementById("wName").innerText = worker.name;

// ================= ATTENDANCE =================
data.attendance ||= {};
data.attendance[todayDate] ||= {};
data.attendance[todayDate][id] ||= {};

let att = { ...data.attendance[todayDate][id] };
const box = document.getElementById("attendanceBox");

// UI
if (worker.type === "maid") {
  box.innerHTML = `
    <p>Subah aayi?</p>
    <div class="choice">
      <button data-key="morning" data-val="true">Yes</button>
      <button data-key="morning" data-val="false">No</button>
    </div>

    <p>Shaam ko aayi?</p>
    <div class="choice">
      <button data-key="evening" data-val="true">Yes</button>
      <button data-key="evening" data-val="false">No</button>
    </div>
  `;
} else {
  box.innerHTML = `
    <p>Aaj aayi?</p>
    <div class="choice">
      <button data-key="single" data-val="true">Yes</button>
      <button data-key="single" data-val="false">No</button>
    </div>
  `;
}

// Bind
box.querySelectorAll("button").forEach(btn => {
  btn.onclick = () => {
    const key = btn.dataset.key;
    const val = btn.dataset.val === "true";
    att[key] = val;
    refreshAttendanceUI();
  };
});

function refreshAttendanceUI() {
  box.querySelectorAll("button").forEach(b => {
    const key = b.dataset.key;
    const val = b.dataset.val === "true";
    b.classList.remove("yes", "no");
    if (att[key] === true && val) b.classList.add("yes");
    if (att[key] === false && !val) b.classList.add("no");
  });
}

refreshAttendanceUI();

// Save attendance
window.saveAttendance = () => {
  const fresh = getData();
  fresh.attendance ||= {};
  fresh.attendance[todayDate] ||= {};
  fresh.attendance[todayDate][id] = { ...att };
  saveData(fresh);
  alert("Attendance saved ❤️");
};

// ================= PAYMENT =================
window.togglePayment = () => {
  document.getElementById("paymentDetails").style.display =
    document.getElementById("paidToday").value === "yes" ? "block" : "none";
};

window.savePayment = () => {
  const fresh = getData();
  fresh.payments ||= [];

  // 🔥 REMOVE any existing payment for today first
  fresh.payments = fresh.payments.filter(
    p => !(p.workerId === id && p.date === todayDate)
  );

  const paid = document.getElementById("paidToday").value;

  // ❌ Nahi diya → nothing saved
  if (paid === "no") {
    saveData(fresh);
    alert("Saved ❤️");
    return;
  }

  // ✅ Haan diya
  const amt = document.getElementById("payAmount").value;
  const reason = document.getElementById("payReason").value;

  if (!amt) {
    alert("Kitna paisa diya?");
    return;
  }

  fresh.payments.push({
    workerId: id,
    date: todayDate,
    amount: Number(amt),
    reason: reason || ""
  });

  saveData(fresh);
  alert("Payment saved ❤️");

  document.getElementById("paidToday").value = "no";
  togglePayment();
  document.getElementById("payAmount").value = "";
  document.getElementById("payReason").value = "";
};
