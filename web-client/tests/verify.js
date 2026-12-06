"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const repoRoot = path.resolve(root, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const jsFiles = ["game.js", "campaign.js", "dungeons.js", "worldmaps.js", "story.js", "items.js", "pwa.js", "sw.js"];

for (const file of jsFiles) {
  new vm.Script(read(file), { filename: file });
  console.log("OK syntax:", file);
}

const html = read("index.html");
const css = read("style.css");
const manifest = JSON.parse(read("manifest.webmanifest"));
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, "HTML contains duplicate IDs");
assert.ok(html.includes('rel="manifest"'), "PWA manifest is not linked");
assert.ok(html.includes('id="installBtn"'), "Install button is missing");
assert.ok((css.match(/{/g) || []).length === (css.match(/}/g) || []).length, "CSS braces are unbalanced");

const expectedScripts = ["game.js", "campaign.js", "dungeons.js", "worldmaps.js", "story.js", "items.js", "pwa.js"];
const loadedScripts = [...html.matchAll(/<script src="\.\/([^"]+)"/g)].map(match => match[1]);
assert.deepEqual(loadedScripts, expectedScripts, "Script load order has changed");
for (const asset of [...html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map(match => match[1])) {
  assert.ok(fs.existsSync(path.join(root, asset)), "Missing HTML asset: " + asset);
}

assert.equal(manifest.display, "standalone", "PWA must open in standalone mode");
assert.ok(manifest.icons.some(icon => icon.sizes === "192x192"), "192px app icon missing");
assert.ok(manifest.icons.some(icon => icon.sizes === "512x512"), "512px app icon missing");
for (const icon of manifest.icons) {
  assert.ok(fs.existsSync(path.join(root, icon.src.replace(/^\.\//, ""))), "Missing PWA icon: " + icon.src);
}

const sw = read("sw.js");
const precache = [...sw.matchAll(/"\.\/([^"]+)"/g)].map(match => match[1]).filter(item => item.length);
for (const file of precache) {
  assert.ok(fs.existsSync(path.join(root, file)), "Missing service-worker cache file: " + file);
}

const campaign = read("campaign.js");
const story = read("story.js");
const dungeons = read("dungeons.js");
const worldmaps = read("worldmaps.js");
function sectionCount(source, startToken, endToken, pattern) {
  const start = source.indexOf(startToken);
  assert.notEqual(start, -1, "Missing section: " + startToken);
  const end = source.indexOf(endToken, start + startToken.length);
  assert.notEqual(end, -1, "Unterminated section: " + startToken);
  return [...source.slice(start, end).matchAll(pattern)].length;
}
assert.equal(sectionCount(campaign, "const S=[", "];", /\["[^"]+","[^"]+","[^"]+","[^"]+","[^"]+","[^"]+",\d+,/g), 32, "Campaign chapter count should be 32");
assert.equal(sectionCount(story, "const D=[", "\n];", /\["[^"]+","[^"]+",\[/g), 32, "Story decision count should be 32");
assert.equal(sectionCount(story, "const D=[", "\n];", /\["[a-z0-9_-]+","[^"]+"/g), 96, "Each story decision should contain three options");
assert.equal(sectionCount(dungeons, "const D=[", "];", /\{id:\d+,name:/g), 32, "Dungeon count should be 32");
assert.equal(sectionCount(worldmaps, "const R=[", "];", /\{id:"/g), 26, "Regional profile count should be 26");

const game = read("game.js");
assert.ok(game.includes("const MAX_LEVEL = 100"), "Level cap missing");
assert.ok(game.includes("function getBattleStats()"), "Battle stat calculator missing");
assert.ok(game.includes("window.EclissiCampaign?.worldMapCombat"), "Regional melee path missing");
assert.ok(game.includes("window.EclissiCampaign?.dungeonActive)updateEnemies(dt)"), "Dungeon enemy update loop is missing");
assert.ok(read("dungeons.js").includes("dungeonCacheRewards"), "Dungeon replay cache rewards are not guarded");
assert.ok(read("dungeons.js").includes("dungeonPuzzleRewards"), "Dungeon replay puzzle rewards are not guarded");
assert.ok(campaign.includes("campaignCraftedRegions[current]"), "Repeat crafting HP reward is not guarded");
assert.ok(campaign.includes("firstClear=!state.chaptersCompleted.includes(finished.id)"), "Repeat chapter rewards are not guarded");
assert.ok(worldmaps.includes("worldDungeonFloorRewards"), "Repeat regional floor rewards are not guarded");
assert.ok(game.includes("Nessun bersaglio nel raggio del Fendente"), "Ultimate target validation missing");
assert.ok(worldmaps.includes("Regional enemies and projectiles"), "Regional enemies are not rendered");
assert.ok(read("pwa.js").includes("window.EclissiCampaign.saveState()"), "PWA exit save does not flush campaign state");
const items = read("items.js");
assert.ok(items.includes("function useItem(name)"), "Consumables are not usable");
assert.ok(items.includes("function craftItem(name)"), "Alchemy crafting is missing");
assert.ok(items.includes("function onPlayerDefeated()"), "Defeat recovery system is missing");
assert.ok(items.includes("function restAndSave()"), "Safe rest/checkpoint system is missing");
assert.ok(campaign.includes("window.EclissiItems.onEnemyDefeated(enemy)"), "Enemy material drops are not connected");
assert.ok(campaign.includes("window.EclissiItems.handleClick(e)"), "Inventory item controls are not connected");
assert.ok(read("sw.js").includes('"./items.js"'), "Consumables are not cached for offline use");
assert.ok(fs.existsSync(path.join(root, "Avvia-ECLISSI.bat")), "Windows launcher is missing");
assert.ok(fs.existsSync(path.join(root, "start-eclissi.ps1")), "Windows local server is missing");
assert.ok(fs.existsSync(path.join(root, "Chiudi-ECLISSI.bat")), "Windows server stop script is missing");
assert.ok(fs.existsSync(path.join(repoRoot, "android-app/app/src/main/java/com/eclissi/game/MainActivity.java")), "Android app shell is missing");
assert.ok(fs.existsSync(path.join(repoRoot, "android-app/app/src/main/res/drawable/eclissi_icon.xml")), "Android launcher icon is missing");
assert.ok(fs.existsSync(path.join(repoRoot, ".github/workflows/android-apk.yml")), "Android APK workflow is missing");
const androidMain = fs.readFileSync(path.join(repoRoot, "android-app/app/src/main/java/com/eclissi/game/MainActivity.java"), "utf8");
assert.ok(androidMain.includes("WebViewAssetLoader"), "Android app does not serve bundled assets securely");
assert.ok(androidMain.includes("appassets.androidplatform.net/assets/index.html"), "Android app entry point is missing");
assert.ok(read("pwa.js").includes("window.EclissiAndroid"), "Native Android app detection is missing");
assert.ok(read("index.html").includes('data-tap="item"'), "Touch quick-item control is missing");
assert.ok(css.includes(".touch-actions button{min-height:44px"), "Small-screen touch targets must be at least 44px tall");
assert.ok(css.includes("@media(orientation:landscape)"), "Landscape phone layout is missing");
assert.ok(game.includes("Original ambient score"), "Original ambient soundtrack is missing");
assert.ok(game.includes("function initAudio()"), "Audio initialization is missing");
assert.ok(game.includes('if(mode!=="game" || !$("dialogueBox").hidden) return;'), "Actions must be blocked outside active gameplay");
assert.ok(read("worldmaps.js").includes("EclissiItems.setCheckpoint"), "Regional safe checkpoints are missing");
assert.ok(![...function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(path.join(dir,entry.name)):[path.join(dir,entry.name)]);}(repoRoot)].some(file=>/\.(?:js|html|css|md|json|yml|ps1|bat|webmanifest|xml|java|gradle)$/i.test(file)&&fs.readFileSync(file,"utf8").toLowerCase().includes(["mine","craft"].join(""))), "A forbidden game reference remains in the repository");
assert.ok(campaign.includes("core.getBattleStats()"), "Player combat stats are not shown in inventory");

console.log("OK HTML, CSS, PWA manifest and cached assets");
console.log("OK campaign data: 32 chapters, 32 decisions, 32 dungeons, 26 regional profiles");
console.log("OK combat, regional map rendering, stat display, PWA, alchemy, recovery and Windows launcher");
console.log("OK repository scan: no excluded-game references.");
console.log("ECLISSI static verification passed.");
