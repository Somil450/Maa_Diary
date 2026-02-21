const KEY = "maaDiary";

function getData(){
  return JSON.parse(localStorage.getItem(KEY)) || {
    workers: {},
    attendance: {},
    payments: [],
    notes: {}
  };
}

function saveData(data){
  localStorage.setItem(KEY, JSON.stringify(data));
}

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function formatDate(d){
  return new Date(d).toLocaleDateString("en-IN", {
    day:"numeric", month:"short", year:"numeric"
  });
}
// ---------- NIGHT MODE GLOBAL ----------
(function(){
  const mode = localStorage.getItem("nightMode");
  if(mode === "true"){
    document.body.classList.add("night");
  }
})();

function toggleNight(){
  document.body.classList.toggle("night");
  localStorage.setItem(
    "nightMode",
    document.body.classList.contains("night")
  );
}