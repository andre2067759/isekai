(() => {
"use strict";
const core = window.EclissiCore;
if (!core) return;
const state = new Proxy({}, { get: (_, key) => core.state[key], set: (_, key, value) => (core.state[key] = value, true) });
const campaign = () => window.EclissiCampaign;
const CATALOG = {
  "Pozione curativa": { hp: 35, mp: 0, desc: "Recupera 35 HP." },
  "Pozione maggiore": { hp: 75, mp: 0, desc: "Recupera 75 HP." },
  "Tonico lunare": { hp: 35, mp: 25, desc: "Recupera 35 HP e 25 MP." },
  "Etere del Primo": { hp: 0, mp: 45, desc: "Recupera 45 MP." }
};
const RECIPES = [
  { name: "Pozione curativa", costs: { erbe: 2 }, label: "Erbe ×2" },
  { name: "Pozione maggiore", costs: { erbe: 3, cristalli: 1 }, label: "Erbe ×3 · Cristalli ×1" },
  { name: "Tonico lunare", costs: { erbe: 2, cristalli: 1 }, label: "Erbe ×2 · Cristalli ×1" },
  { name: "Etere del Primo", costs: { cristalli: 2, erbe: 1 }, label: "Cristalli ×2 · Erbe ×1" }
];
let autosaveClock = 0;
let recovering = false;
let lastItemUse = 0;

function safeMap(map) {
  return map === "village" || map === "forest" || /^world:[a-z0-9-]+:(city|village)$/.test(String(map || ""));
}
function normalizeCheckpoint(value) {
  if (!value || typeof value !== "object" || !safeMap(value.map)) return null;
  const x = Number(value.x), y = Number(value.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return { map: value.map, x: Math.max(24, Math.min(1256, x)), y: Math.max(48, Math.min(744, y)), label: String(value.label || "Ultimo rifugio").slice(0, 60) };
}
function defaultCheckpoint() {
  const map = String(state.map || "village");
  if (map === "forest") return { map: "forest", x: 90, y: 465, label: "Ingresso del Bosco" };
  if (map === "village") return { map: "village", x: 310, y: 465, label: "Casa di Lyth" };
  if (/^world:[a-z0-9-]+:city$/.test(map)) return { map, x: 640, y: 590, label: "Città" };
  if (/^world:[a-z0-9-]+:village$/.test(map)) return { map, x: 180, y: 590, label: "Villaggio" };
  return { map: "village", x: 310, y: 465, label: "Casa di Lyth" };
}
state.checkpoint = normalizeCheckpoint(state.checkpoint) || defaultCheckpoint();
state.defeats = Math.max(0, Math.floor(Number(state.defeats) || 0));
state.battleItemsUsed = Math.max(0, Math.floor(Number(state.battleItemsUsed) || 0));
state.materials = Object.assign({ legno: 0, minerale: 0, erbe: 0, cristalli: 0 }, state.materials || {});
if (!Array.isArray(state.inventory)) state.inventory = [];

function save() {
  if (typeof campaign()?.saveState === "function") campaign().saveState();
  else core.saveState(false);
}
function refreshInventory() {
  if (typeof campaign()?.renderPanel === "function") campaign().renderPanel("inventory");
  core.updateUI();
}
function countItem(name) {
  return state.inventory.reduce((n, item) => n + (item === name ? 1 : 0), 0);
}
function useItem(name) {
  const effect = CATALOG[name];
  if (!effect || core.mode !== "game") return false;
  const now = Date.now();
  if (now - lastItemUse < 650) return false;
  const index = state.inventory.indexOf(name);
  if (index < 0) { core.toast("Questo oggetto non è presente nella borsa."); return false; }
  const hpGain = Math.min(effect.hp, Math.max(0, state.maxHp - state.hp));
  const mpGain = Math.min(effect.mp, Math.max(0, state.maxMp - state.mp));
  if (hpGain <= 0 && mpGain <= 0) { core.toast("Le tue energie sono già al massimo."); return false; }
  state.inventory.splice(index, 1);
  state.hp = Math.min(state.maxHp, state.hp + hpGain);
  state.mp = Math.min(state.maxMp, state.mp + mpGain);
  state.battleItemsUsed += 1;
  lastItemUse = now;
  core.sfx("magic");
  core.updateUI();
  save();
  const details = [];
  if (hpGain) details.push("+" + hpGain + " HP");
  if (mpGain) details.push("+" + mpGain + " MP");
  core.toast(name + " · " + details.join(" · "));
  return true;
}
function useQuick() {
  const hpRatio = state.hp / Math.max(1, state.maxHp);
  const mpRatio = state.mp / Math.max(1, state.maxMp);
  const owned = name => countItem(name) > 0;
  let choice = null;
  if (hpRatio < 0.48) choice = owned("Pozione maggiore") ? "Pozione maggiore" : owned("Tonico lunare") ? "Tonico lunare" : owned("Pozione curativa") ? "Pozione curativa" : null;
  if (!choice && mpRatio < 0.48 && owned("Etere del Primo")) choice = "Etere del Primo";
  if (!choice && hpRatio < 0.82) choice = owned("Tonico lunare") ? "Tonico lunare" : owned("Pozione curativa") ? "Pozione curativa" : owned("Pozione maggiore") ? "Pozione maggiore" : null;
  if (!choice && mpRatio < 0.82 && owned("Etere del Primo")) choice = "Etere del Primo";
  if (!choice) choice = ["Pozione maggiore", "Tonico lunare", "Pozione curativa", "Etere del Primo"].find(owned) || null;
  if (!choice) { core.toast("Non hai oggetti utilizzabili. Puoi crearne nell'inventario."); return false; }
  return useItem(choice);
}
function canCraft(recipe) {
  return Object.entries(recipe.costs).every(([key, amount]) => (Number(state.materials[key]) || 0) >= amount);
}
function craftItem(name) {
  const recipe = RECIPES.find(item => item.name === name);
  if (!recipe) return false;
  if (!canCraft(recipe)) { core.toast("Materiali insufficienti per " + name + "."); return false; }
  Object.entries(recipe.costs).forEach(([key, amount]) => { state.materials[key] = Math.max(0, (Number(state.materials[key]) || 0) - amount); });
  state.inventory.push(name);
  core.logEvent("Hai creato: " + name + ".");
  core.sfx("confirm");
  save();
  refreshInventory();
  core.toast(name + " creato.");
  return true;
}
function isSafeRestArea() {
  if (campaign()?.dungeonActive) return false;
  const map = String(state.map || "");
  if (!safeMap(map)) return false;
  return !core.enemies.some(enemy => enemy && enemy.alive && Math.hypot(enemy.x - core.hero.x, enemy.y - core.hero.y) < 280)
    && !(core.enemyProjectiles || []).some(projectile => Math.hypot(projectile.x - core.hero.x, projectile.y - (core.hero.y - 25)) < 180);
}
function setCheckpoint(map, x, y, label) {
  if (!safeMap(map)) return false;
  const point = normalizeCheckpoint({ map, x, y, label });
  if (!point) return false;
  state.checkpoint = point;
  return true;
}
function restAndSave() {
  if (!isSafeRestArea()) { core.toast("Qui non è sicuro riposare: raggiungi un villaggio o libera la zona."); return false; }
  const fee = state.map === "village" || String(state.map).endsWith(":city") || String(state.map).endsWith(":village") ? 5 : 15;
  if ((Number(state.coins) || 0) < fee) { core.toast("Servono " + fee + " monete per riposare."); return false; }
  state.coins = Math.max(0, (Number(state.coins) || 0) - fee);
  state.hp = state.maxHp;
  state.mp = state.maxMp;
  setCheckpoint(state.map, core.hero.x, core.hero.y, "Rifugio · " + (state.map === "village" ? "Lyth" : String(state.map).split(":").slice(-1)[0]));
  core.logEvent("Andrea si è riposato e ha registrato un nuovo punto di recupero.");
  core.updateUI();
  save();
  core.sfx("level");
  core.toast("Riposo completato. HP e MP ripristinati; checkpoint aggiornato.");
  refreshInventory();
  return true;
}
function onPlayerDefeated() {
  if (recovering) return;
  recovering = true;
  const checkpoint = normalizeCheckpoint(state.checkpoint) || defaultCheckpoint();
  const fee = Math.min(Number(state.coins) || 0, Math.floor(Math.max(0, Number(state.coins) || 0) * 0.05));
  state.coins = Math.max(0, (Number(state.coins) || 0) - fee);
  state.defeats += 1;
  state.hp = Math.max(1, Math.ceil(state.maxHp * 0.45));
  state.mp = Math.max(0, Math.ceil(state.maxMp * 0.35));
  if (campaign()?.dungeonActive) {
    core.hero.x = 260; core.hero.y = 620;
  } else if (campaign()?.worldMapActive && String(state.map).startsWith("world:")) {
    const parts = String(state.map).split(":");
    const fallbackMap = "world:" + parts[1] + ":village";
    const destination = checkpoint.map.startsWith("world:") ? checkpoint.map : fallbackMap;
    if (!window.EclissiWorldMaps?.spawnMap?.(destination, true)) window.EclissiWorldMaps?.spawnMap?.(fallbackMap, true);
    core.hero.x = core.hero.x || 180; core.hero.y = core.hero.y || 590;
  } else if (state.map === "forest") {
    core.hero.x = checkpoint.map === "forest" ? checkpoint.x : 90;
    core.hero.y = checkpoint.map === "forest" ? checkpoint.y : 465;
  } else {
    core.hero.x = checkpoint.map === "village" ? checkpoint.x : 310;
    core.hero.y = checkpoint.map === "village" ? checkpoint.y : 465;
    if (state.map !== "village") core.changeMap("village", false);
  }
  state.x = core.hero.x; state.y = core.hero.y;
  core.enemyProjectiles.splice(0); core.projectiles.splice(0);
  core.hero.invuln = 2;
  core.enemies.forEach(enemy => { if (enemy && enemy.alive) enemy.cool = Math.max(Number(enemy.cool) || 0, 1); });
  core.updateUI();
  core.logEvent("Sconfitta: Andrea si è ritirato al checkpoint senza perdere i progressi.");
  save();
  const message = fee > 0 ? "Hai perso lo scontro e sei tornato al rifugio. Una piccola parte delle monete è servita per il recupero." : "Hai perso lo scontro e sei tornato al rifugio. I progressi e i nemici già sconfitti sono stati conservati.";
  core.showDialogue([message, "Andrea recupera il 45% degli HP e il 35% dei MP. Riposati in un luogo sicuro o usa una pozione prima di riprovare."], "RECUPERO", () => { recovering = false; core.updateUI(); });
}
function onEnemyDefeated(enemy) {
  const materials = state.materials;
  if (enemy?.isBoss) {
    materials.erbe = (Number(materials.erbe) || 0) + 2;
    materials.cristalli = (Number(materials.cristalli) || 0) + 1;
    core.toast("Bottino del custode · erbe ×2 · cristalli ×1");
  } else {
    let found = [];
    if (Math.random() < 0.32) { materials.erbe = (Number(materials.erbe) || 0) + 1; found.push("erbe"); }
    if (Math.random() < 0.14) { materials.cristalli = (Number(materials.cristalli) || 0) + 1; found.push("cristalli"); }
    if (found.length) core.toast("Materiali raccolti · " + found.join(" · "));
  }
  if (typeof campaign()?.saveState === "function") campaign().saveState();
}
function tick(dt) {
  if (core.mode !== "game" || state.settings?.autosave === false) { autosaveClock = 0; return; }
  autosaveClock += Math.max(0, Number(dt) || 0);
  if (autosaveClock >= 30) { autosaveClock %= 30; save(); }
}
function decorateInventory(target) {
  if (!target || target.querySelector("#consumableSection")) return;
  target.querySelectorAll(".inventory-item").forEach(row => {
    const name = row.querySelector("b")?.textContent || "";
    if (!CATALOG[name]) return;
    row.querySelector("[data-equip-item]")?.remove();
    const button = document.createElement("button");
    button.className = "pixel-btn tiny";
    button.type = "button";
    button.dataset.useItem = name;
    button.textContent = "USA";
    row.appendChild(button);
  });
  const mats = state.materials || {};
  const materialLine = ["erbe", "cristalli", "minerale", "legno"].map(key => key.toUpperCase() + " " + (Number(mats[key]) || 0)).join(" · ");
  const recipes = RECIPES.map(recipe => {
    const disabled = canCraft(recipe) ? "" : " disabled";
    return '<article class="recipe-card"><div><b>' + recipe.name + '</b><small>' + recipe.label + '</small></div><button class="pixel-btn tiny" type="button" data-craft-item="' + recipe.name + '"' + disabled + '>CREA</button></article>';
  }).join("");
  const checkpoint = normalizeCheckpoint(state.checkpoint) || defaultCheckpoint();
  target.insertAdjacentHTML("beforeend",
    '<section id="consumableSection" class="consumable-section">' +
      '<h3 class="subheading">OGGETTI UTILIZZABILI</h3>' +
      '<p class="hours-note">Le pozioni funzionano anche durante il combattimento. Premi R su PC o OGGETTO sul touch per usare automaticamente quella più utile.</p>' +
      '<div class="craft-material-line">' + materialLine + '</div>' +
      '<h3 class="subheading">ALCHIMIA · CREA PROVVISTE</h3><div class="recipe-grid">' + recipes + '</div>' +
      '<h3 class="subheading">RIFUGIO E RECUPERO</h3>' +
      '<div class="rest-card"><div><b>' + checkpoint.label + '</b><small>Ultimo checkpoint · ' + checkpoint.map + '</small></div><button class="pixel-btn tiny" type="button" data-rest-save>RIPOSA · 5/15 MONETE</button></div>' +
      '<p class="hours-note">In caso di sconfitta tornerai al checkpoint con parte di HP e MP. Non perderai capitoli, missioni o nemici già sconfitti.</p>' +
    '</section>'
  );
}
function handleClick(event) {
  const target = event.target?.closest?.("[data-use-item],[data-craft-item],[data-rest-save]");
  if (!target) return false;
  if (target.hasAttribute("data-use-item")) { useItem(target.getAttribute("data-use-item")); refreshInventory(); return true; }
  if (target.hasAttribute("data-craft-item")) { craftItem(target.getAttribute("data-craft-item")); return true; }
  if (target.hasAttribute("data-rest-save")) { restAndSave(); return true; }
  return false;
}
window.EclissiItems = { catalog: CATALOG, recipes: RECIPES, useItem, useQuick, craftItem, restAndSave, canCraft, setCheckpoint, onPlayerDefeated, onEnemyDefeated, tick, decorateInventory, handleClick };
})();