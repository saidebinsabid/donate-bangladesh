function handleToggle(id, status) {
  document.getElementById(id).style.display = status;
}
function activeButton(id) {
  document.getElementById(id).style.background = "#B4F461";
  document.getElementById(id).style.fontWeight = "600";
  document.getElementById(id).style.border = "none";
}

function noActiveButton(id) {
  document.getElementById(id).style.background = "";
  document.getElementById(id).style.fontWeight = "400";
  document.getElementById(id).style.border = "2px solid #D0D0D0";
}

function updateDateTime() {
  const now = new Date();
  return now
    .toLocaleString("en-US", {
      timeZone: "Asia/Dhaka",
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .replace(/,/g, "");
}
function show() {
  document.getElementById("my_modal_1").showModal();
}
