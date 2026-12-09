const services = [
 { name: "Employee Portal", status: "Operational", update: "Sign-in and navigation are working normally." },
 { name: "Payments API", status: "Degraded", update: "Payment confirmations may take longer than usual." },
 { name: "Notification Service", status: "Outage", update: "Email notifications are temporarily unavailable." }
];
const list = document.getElementById("service-list");
const filter = document.getElementById("status-filter");
const emptyState = document.getElementById("empty-state");
function renderCounts() {
 ["Operational", "Degraded", "Outage"].forEach(function (s) {
   document.getElementById("count-" + s.toLowerCase()).textContent =
     services.filter(function (x) { return x.status === s; }).length;
 });
}
function renderList() {
 const chosen = filter.value;
 const shown = chosen === "All" ? services : services.filter(function (x) { return x.status === chosen; });
 list.innerHTML = "";
 shown.forEach(function (s) {
   const li = document.createElement("li");
   li.className = "service";
   li.innerHTML = '<span><strong>' + s.name + '</strong></span>' +
     '<span class="badge ' + s.status.toLowerCase() + '">' + s.status + '</span>' +
     '<span>' + s.update + '</span>';
   list.appendChild(li);
 });
 emptyState.hidden = shown.length > 0;
}
filter.addEventListener("change", renderList);
const form = document.getElementById("incident-form");
form.addEventListener("submit", function (e) {
 e.preventDefault();
 const service = document.getElementById("service-select").value;
 const summaryBox = document.getElementById("summary");
 const summary = summaryBox.value.trim();
 const serviceError = document.getElementById("service-error");
 const summaryError = document.getElementById("summary-error");
 const message = document.getElementById("form-message");
 let valid = true;
 serviceError.textContent = "";
 summaryError.textContent = "";
 message.textContent = "";
 if (!service) {
   serviceError.textContent = "Please select a service.";
   valid = false;
 }
 if (summary.length < 10 || summary.length > 120) {
   summaryError.textContent = "Summary must be 10-120 characters.";
   valid = false;
 }
 if (!valid) return;
 message.textContent = "Demo report accepted for " + service;
 form.reset();
});
renderCounts();
renderList();