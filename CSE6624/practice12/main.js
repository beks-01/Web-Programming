const countEl = document.getElementById("count");
document.getElementById("inc").addEventListener("click", function () {
  countEl.textContent = String(Number(countEl.textContent) + 1);
});

const form = document.getElementById("form");
const item = document.getElementById("item");
const list = document.getElementById("list");
const clearBtn = document.getElementById("clear");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Prevents page reload
  const text = item.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);

  item.value = "";
  item.focus();
});

clearBtn.addEventListener("click", function () {
  list.innerHTML = "";
});