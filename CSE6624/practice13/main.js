const KEY = "cse6624-w13-note";
const input = document.getElementById("input");
const out = document.getElementById("out");

function show() {
  out.textContent = localStorage.getItem(KEY) || "(empty)";
}
show();

document.getElementById("save").addEventListener("click", function () {
  localStorage.setItem(KEY, input.value);
  show();
});

document.getElementById("clear").addEventListener("click", function () {
  localStorage.removeItem(KEY);
  show();
});