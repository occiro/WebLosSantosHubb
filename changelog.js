// Agregá un objeto nuevo al principio de CHANGELOG_DATA cada vez que subas un update.
// Tipos válidos: "added" (Agregado), "fixed" (Arreglado), "changed" (Ajustado).

const CHANGELOG_DATA = [
  {
    version: "v0.1.0",
    date: "Diciembre 2026",
    title: "Base limpia del servidor y rework inicial de la web",
    entries: [
      { type: "added", text: "Estructura de carpetas separada para FXServer, Qbox, bot y web." },
      { type: "added", text: "Sección de Changelog filtrable para registrar cada actualización." },
      { type: "changed", text: "Discord organizado con canales de soporte y 4 salas de voz chill." }
    ]
  }
];

const TYPE_LABELS = {
  added: "Agregado",
  fixed: "Arreglado",
  changed: "Ajustado"
};

function renderChangelog(filter = "all") {
  const container = document.getElementById("changelog-container");
  if (!container) return;

  const versionEl = document.getElementById("stat-version");
  if (versionEl && CHANGELOG_DATA[0]) {
    versionEl.textContent = CHANGELOG_DATA[0].version;
  }

  const html = CHANGELOG_DATA.map((patch) => {
    const items = patch.entries.filter((e) => filter === "all" || e.type === filter);
    if (!items.length) return "";

    return `
      <article class="patch">
        <div class="patch-top">
          <span class="patch-ver">${patch.version}</span>
          <span class="patch-date">${patch.date}</span>
        </div>
        <h3 class="patch-title">${patch.title}</h3>
        <ul class="patch-items">
          ${items
            .map(
              (item) => `
            <li>
              <span class="tag ${item.type}">${TYPE_LABELS[item.type] || item.type}</span>
              <span>${item.text}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      </article>
    `;
  }).join("");

  container.innerHTML =
    html || `<p style="color: var(--muted);">No hay cambios de este tipo en las versiones cargadas.</p>`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderChangelog("all");

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const filterBar = document.getElementById("changelog-filters");
  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      filterBar.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      renderChangelog(btn.dataset.filter);
    });
  }

  const burger = document.getElementById("burger");
  const links = document.getElementById("links");
  if (burger && links) {
    burger.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
  }
});