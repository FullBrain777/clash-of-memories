const RARITY_LABEL = {
  commune: "Commune",
  rare: "Rare",
  tres_rare: "Très rare",
  epic: "Epic",
  legendaire: "Légendaire",
  secrete: "Secrète",
};

function qs(sel){ return document.querySelector(sel); }
function qsa(sel){ return Array.from(document.querySelectorAll(sel)); }

async function loadCards(){
  const res = await fetch("data/cards.json");
  return await res.json();
}

function getPageType(){
  const t = document.body.getAttribute("data-type");
  return t || "all";
}

function setActiveMenu(){
  const path = location.pathname.split("/").pop() || "index.html";
  qsa(".menu a").forEach(a=>{
    const href = a.getAttribute("href");
    if(href === path) a.classList.add("active");
  });
}

function cardItemHTML(c){
  const sub = c.sousTitre ? `<div class="sub">${escapeHtml(c.sousTitre)}</div>` : "";
  const num = (typeof c.numero === "number") ? `#${c.numero}` : "";
  return `
  <a class="card" href="carte.html?slug=${encodeURIComponent(c.slug)}">
    <img src="${c.image}" alt="${escapeHtml(c.nom)}" loading="lazy" />
    <div class="badge ${c.rarete}">
      <span class="dot"></span>
      ${RARITY_LABEL[c.rarete] || c.rarete}
    </div>
    <div class="meta">
      <div class="name">${escapeHtml(c.nom)}</div>
      ${sub}
      <div class="small">${num} • ${prettyType(c.type)}</div>
    </div>
  </a>`;
}

function prettyType(t){
  if(t === "personnage") return "Personnage";
  if(t === "magie") return "Magie";
  if(t === "piege") return "Piège";
  return t || "";
}

function escapeHtml(str){
  return String(str ?? "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

function applyFilters(cards){
  const search = (qs("#search")?.value || "").trim().toLowerCase();
  const rarete = qs("#rarete")?.value || "";
  const typePage = getPageType();

  return cards.filter(c=>{
    if(typePage !== "all" && c.type !== typePage) return false;
    if(rarete && c.rarete !== rarete) return false;
    if(search){
      const hay = `${c.nom} ${c.sousTitre || ""} ${c.numero || ""}`.toLowerCase();
      if(!hay.includes(search)) return false;
    }
    return true;
  });
}

async function initListPage(){
  setActiveMenu();
  const cards = await loadCards();
  const grid = qs("#grid");
  if(!grid) return;

  const render = ()=>{
    const filtered = applyFilters(cards);
    grid.innerHTML = filtered.map(cardItemHTML).join("");
    const count = qs("#count");
    if(count) count.textContent = `${filtered.length} carte(s)`;
  };

  qsa("#search, #rarete").forEach(el=>{
    if(el) el.addEventListener("input", render);
    if(el) el.addEventListener("change", render);
  });

  render();
}

function getSlug(){
  const p = new URLSearchParams(location.search);
  return p.get("slug");
}

async function initDetailPage(){
  setActiveMenu();
  const slug = getSlug();
  const cards = await loadCards();
  const c = cards.find(x=>x.slug === slug) || null;

  if(!c){
    qs("#detail").innerHTML = `<div class="panel">Carte introuvable.</div>`;
    return;
  }

  qs("#cardImage").src = c.image;
  qs("#cardImage").alt = c.nom;

  qs("#dName").textContent = c.nom;
  qs("#dSub").textContent = c.sousTitre || "";
  qs("#dType").textContent = prettyType(c.type);
  qs("#dNum").textContent = (typeof c.numero === "number") ? `#${c.numero}` : "";
  qs("#dRarity").textContent = RARITY_LABEL[c.rarete] || c.rarete;
  qs("#dRarity").className = `badge ${c.rarete}`;

  const stats = [];
  if(c.type === "personnage"){
    if(c.attaque != null) stats.push(`<span class="pill">ATQ: ${escapeHtml(c.attaque)}</span>`);
    if(c.defense != null) stats.push(`<span class="pill">DEF: ${escapeHtml(c.defense)}</span>`);
  }
  if(c.classe) stats.push(`<span class="pill">${escapeHtml(c.classe)}</span>`);
  if(c.role) stats.push(`<span class="pill">${escapeHtml(c.role)}</span>`);
  qs("#dStats").innerHTML = stats.join("");

  qs("#dText").textContent = c.texte || "";
}

document.addEventListener("DOMContentLoaded", ()=>{
  const page = document.body.getAttribute("data-page");
  if(page === "list") initListPage();
  if(page === "detail") initDetailPage();
});
