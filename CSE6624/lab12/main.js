const form = document.getElementById("form");
const item = document.getElementById("item");
const list = document.getElementById("list");
const empty = document.getElementById("empty");

function updateEmptyState() {
  empty.style.display = list.children.length === 0 ? "block" : "none";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = item.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  
  const span = document.createElement("span");
  span.className = "text";
  span.textContent = text + " ";

  const delBtn = document.createElement("button");
  delBtn.className = "del";
  delBtn.textContent = "Delete";

  li.addEventListener("click", function () {
    li.classList.toggle("done");
  });

  delBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    li.remove();
    updateEmptyState();
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  list.appendChild(li);

  item.value = "";
  updateEmptyState();
});