async function loadSiteData() {
  const response = await fetch("./site.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to load site.json: ${response.status}`);
  }
  return response.json();
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node && value) {
    node.textContent = value;
  }
}

function renderHeroActions(actions) {
  const host = document.getElementById("hero-actions");
  if (!host) return;
  host.innerHTML = "";

  for (const action of actions || []) {
    const link = document.createElement("a");
    link.href = action.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = action.label;
    link.className = action.style === "secondary" ? "text-link" : "button-link";
    host.appendChild(link);
  }
}

function renderContacts(contacts) {
  const host = document.getElementById("contact-list");
  if (!host) return;
  host.innerHTML = "";

  for (const item of contacts || []) {
    const row = document.createElement("div");
    row.className = "contact-item";

    const label = document.createElement("div");
    label.className = "contact-label";
    label.textContent = item.label;

    const value = document.createElement(item.url ? "a" : "div");
    value.className = "contact-value";
    value.textContent = item.value;
    if (item.url) {
      value.href = item.url;
      value.target = "_blank";
      value.rel = "noreferrer";
    }

    row.append(label, value);
    host.appendChild(row);
  }
}

function renderLinks(links) {
  const host = document.getElementById("primary-links");
  if (!host) return;
  host.innerHTML = "";

  for (const item of links || []) {
    const row = document.createElement("a");
    row.className = "channel-item";
    row.href = item.url;
    row.target = "_blank";
    row.rel = "noreferrer";

    const label = document.createElement("div");
    label.className = "channel-label";
    label.textContent = item.label;

    const value = document.createElement("div");
    value.className = "channel-url";
    value.textContent = item.url_label || item.url;

    row.append(label, value);
    host.appendChild(row);
  }
}

function applySiteData(data) {
  document.title = data.meta_title || data.brand_name || "Public Profile";

  setText("site-kicker", data.site_kicker);
  setText("brand-name", data.brand_name);
  setText("brand-subtitle", data.brand_subtitle);
  setText("hero-summary", data.hero_summary);
  setText("owner-name", data.owner_name);
  setText("owner-role", data.owner_role);
  setText("verification-note", data.verification_note);
  setText("about-title", data.about_title);
  setText("about-body", data.about_body);
  setText("notes-title", data.notes_title);
  setText("notes-body", data.notes_body);
  setText("footer-line", data.footer_line);

  renderHeroActions(data.hero_actions);
  renderContacts(data.contacts);
  renderLinks(data.primary_links);
}

loadSiteData()
  .then(applySiteData)
  .catch((error) => {
    console.error(error);
    setText(
      "hero-summary",
      "site.json 無法載入，請確認這個 repo 已完整上傳到 GitHub Pages。"
    );
  });
