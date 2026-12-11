const filters = document.querySelector(".filters");
const years = document.querySelectorAll(".year");
const statusText = document.querySelector("#count");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const selected = event.target.closest("button[data-filter]");
  if (!selected) return;

  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === selected));
  }

  const type = selected.dataset.filter;
  let total = 0;
  for (const year of years) {
    let visible = 0;
    for (const paper of year.querySelectorAll("li")) {
      paper.hidden = type !== "all" && paper.dataset.type !== type;
      if (!paper.hidden) visible++;
    }
    year.hidden = visible === 0;
    total += visible;
  }
  statusText.textContent = `显示 ${total} 篇论文`;
});
