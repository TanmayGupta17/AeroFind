const examples = ["Hawaii", "Bali", "Florida", "Manama", "TUL", "Brussels", "Londn", "LON", "東京", "北京", "서울", "دﺑﻲ", "Sao Paulo", "München"];
const input = document.querySelector("#search");
const results = document.querySelector("#results");
const count = document.querySelector("#count");
const chips = document.querySelector("#chips");

for (const example of examples) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = example;
  button.addEventListener("click", () => {
    input.value = example;
    runSearch();
    input.focus();
  });
  chips.append(button);
}

let requestId = 0;
input.addEventListener("input", runSearch);
runSearch();

async function runSearch() {
  const id = ++requestId;
  const query = input.value.trim();
  if (!query) {
    render([]);
    return;
  }

  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
  const payload = await response.json();
  if (id === requestId) render(payload.results);
}

function render(items) {
  count.textContent = `${items.length} shown`;
  results.replaceChildren();

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No airport matches.";
    results.append(empty);
    return;
  }

  for (const item of items) {
    const row = document.createElement("article");
    row.className = "result";
    row.innerHTML = `
      <div>
        <p class="label"></p>
        <p class="subtitle"></p>
        <p class="meta"></p>
      </div>
      <div class="codes"></div>
    `;

    row.querySelector(".label").textContent = item.label;
    row.querySelector(".subtitle").textContent = item.subtitle;
    row.querySelector(".meta").textContent = `${item.type} · ${item.reason} · score ${item.score}`;

    const codeWrap = row.querySelector(".codes");
    for (const code of item.airportCodes) {
      const badge = document.createElement("span");
      badge.className = "code";
      badge.textContent = code;
      codeWrap.append(badge);
    }
    results.append(row);
  }
}
