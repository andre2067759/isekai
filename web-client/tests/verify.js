"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const jsFiles = ["game.js", "campaign.js", "dungeons.js", "worldmaps.js", "story.js", "pwa.js", "sw.js"];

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

const expectedScripts = ["game.js", "campaign.js", "dungeons.js", "worldmaps.js", "story.js", "pwa.js"];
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
assert.ok(campaign.includes("core.getBattleStats()"), "Player combat stats are not shown in inventory");

console.log("OK HTML, CSS, PWA manifest and cached assets");
console.log("OK campaign data: 32 chapters, 32 decisions, 32 dungeons, 26 regional profiles");
console.log("OK combat, regional map rendering, stat display and PWA save hooks");
console.log("ECLISSI static verification passed.");
