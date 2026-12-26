async function load() {
  const root = document.getElementById("list");
  try {
    const res = await fetch("./data.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const items = await res.json();
    root.innerHTML = "";
    for (const item of items) {
      const li = document.createElement("li");
      li.innerHTML = "<strong>" + item.title + "</strong>: " + item.blurb;
      root.appendChild(li);
    }
  } catch (err) {
    root.textContent = "Could not load data.json - use Live Server. " + err.message;
    console.error(err);
  }
}
load();