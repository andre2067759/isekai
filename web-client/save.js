(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.EclissiSave = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const VERSION = 2;
  const BACKUP_SUFFIX = "-backup";
  const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
  function isRecord(value) { return !!value && typeof value === "object" && !Array.isArray(value); }
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function number(value, fallback, min, max, integer) {
    const n=Number(value), safe=Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
    return integer?Math.floor(safe):safe;
  }
  function strings(value,fallback,limit,maxLength) {
    const source=Array.isArray(value)?value:fallback;
    return [...new Set(source.filter(item=>typeof item==="string"&&item.trim()).map(item=>item.slice(0,maxLength)))].slice(0,limit);
  }
  function parseCandidate(raw) {
    if(typeof raw!=="string"||!raw||raw.length>MAX_IMPORT_BYTES)return null;
    try {
      const parsed=JSON.parse(raw);
      if(!isRecord(parsed)||!Number.isFinite(Number(parsed.level))||!Array.isArray(parsed.inventory))return null;
      if(parsed.inventory.length>500||!parsed.inventory.every(item=>typeof item==="string"&&item.length<=120))return null;
      return parsed;
    } catch(_){return null;}
  }
  function normalize(input,defaults,options) {
    if(!isRecord(input))throw new TypeError("Salvataggio non valido.");
    const base=clone(defaults||{}),opts=options||{},maxLevel=number(opts.maxLevel,100,1,1000,true);
    const out=Object.assign(base,input);
    out.level=number(input.level,1,1,maxLevel,true);
    out.xp=number(input.xp,0,0,1000000000,false);
    out.age=number(input.age,number(base.age,6,0,200,true),0,200,true);
    out.maxHp=number(input.maxHp,number(base.maxHp,100,1,100000,false),1,100000,false);
    out.maxMp=number(input.maxMp,number(base.maxMp,60,1,100000,false),1,100000,false);
    out.hp=number(input.hp,out.maxHp,0,out.maxHp,false);
    out.mp=number(input.mp,out.maxMp,0,out.maxMp,false);
    out.quest=number(input.quest,0,0,200,true);
    out.campaignChapter=number(input.campaignChapter,1,1,32,true);
    out.unlockedChapter=number(input.unlockedChapter,out.campaignChapter,1,32,true);
    out.coins=number(input.coins,0,0,1000000000,true);
    out.playSeconds=number(input.playSeconds,0,0,2147483647,false);
    out.kills=number(input.kills,0,0,10000000,true);
    out.defeats=number(input.defeats,0,0,10000000,true);
    out.battleItemsUsed=number(input.battleItemsUsed,0,0,10000000,true);
    out.x=number(input.x,number(base.x,310,-10000,10000,false),-10000,10000,false);
    out.y=number(input.y,number(base.y,465,-10000,10000,false),-10000,10000,false);
    out.map=typeof input.map==="string"&&input.map.length<=160?input.map:String(base.map||"village");
    out.inventory=strings(input.inventory,base.inventory||[],500,120);
    out.skill=strings(input.skill,base.skill||[],200,120);
    out.companions=strings(input.companions,base.companions||[],50,120);
    out.log=strings(input.log,base.log||[],40,240);
    out.sideCompleted=strings(input.sideCompleted,[],1000,180);
    out.storyFlags=strings(input.storyFlags,[],1000,180);
    out.chaptersCompleted=[...new Set((Array.isArray(input.chaptersCompleted)?input.chaptersCompleted:[])
      .map(value=>Number(value)).filter(value=>Number.isInteger(value)&&value>=1&&value<=32))];
    out.activeSideQuests=(Array.isArray(input.activeSideQuests)?input.activeSideQuests:[]).filter(isRecord).slice(0,300);
    out.settings=Object.assign({},base.settings||{},isRecord(input.settings)?input.settings:{});
    out.settings.volume=number(out.settings.volume,.65,0,1,false);
    out.settings.uiScale=number(out.settings.uiScale,1,.8,1.3,false);
    out.settings.difficulty=["story","normal","hard"].includes(out.settings.difficulty)?out.settings.difficulty:"normal";
    for(const key of ["particles","screenShake","autosave"])out.settings[key]=out.settings[key]!==false;
    out.difficulty=["story","normal","hard"].includes(input.difficulty)?input.difficulty:out.settings.difficulty;
    out.equipment=Object.assign({},base.equipment||{},isRecord(input.equipment)?input.equipment:{});
    for(const key of ["weapon","armor","accessory"]){
      if(typeof out.equipment[key]!=="string")out.equipment[key]=String((base.equipment||{})[key]||"");
      out.equipment[key]=out.equipment[key].slice(0,120);
    }
    out.equipmentStats=Object.assign({},base.equipmentStats||{},isRecord(input.equipmentStats)?input.equipmentStats:{});
    out.equipmentStats.attack=number(out.equipmentStats.attack,0,0,68,false);
    out.equipmentStats.magic=number(out.equipmentStats.magic,0,0,68,false);
    out.equipmentStats.defense=number(out.equipmentStats.defense,0,0,.5,false);
    out.materials=Object.assign({},base.materials||{},isRecord(input.materials)?input.materials:{});
    for(const key of ["legno","minerale","erbe","cristalli"])out.materials[key]=number(out.materials[key],0,0,1000000,true);
    for(const key of ["storyChoices","storyTraits","relationships","worldSecrets","worldDungeonFloors","worldDungeonFloorRewards","worldMapVisited"]){
      if(Array.isArray(base[key]))out[key]=Array.isArray(input[key])?input[key].slice(0,1000):clone(base[key]);
      else if(isRecord(base[key]))out[key]=isRecord(input[key])?input[key]:clone(base[key]);
      else if(Array.isArray(input[key]))out[key]=input[key].slice(0,1000);
      else if(isRecord(input[key]))out[key]=input[key];
    }
    const nextXp=typeof opts.xpForNextLevel==="function"?opts.xpForNextLevel(out.level):100+(out.level-1)*15;
    out.xp=out.level>=maxLevel?0:Math.min(out.xp,Math.max(0,nextXp-1));
    out.saveVersion=VERSION;
    out.savedAt=number(input.savedAt,0,0,9007199254740991,false);
    return out;
  }
  function read(storage,key){try{return storage.getItem(key);}catch(_){return null;}}
  function validStored(raw){return !!parseCandidate(raw);}
  function load(storage,key,defaults,options){
    const currentRaw=read(storage,key),current=parseCandidate(currentRaw);
    if(current)return {state:normalize(current,defaults,options),recovered:false,source:"primary"};
    const backup=parseCandidate(read(storage,key+BACKUP_SUFFIX));
    if(backup){
      const state=normalize(backup,defaults,options);
      try{storage.setItem(key,JSON.stringify(state));}catch(_){}
      return {state,recovered:true,source:"backup"};
    }
    return {state:clone(defaults||{}),recovered:false,source:"defaults"};
  }
  function write(storage,key,state){
    if(!isRecord(state))return false;
    try{
      const current=read(storage,key);
      if(validStored(current)){try{storage.setItem(key+BACKUP_SUFFIX,current);}catch(_){}}
      const raw=JSON.stringify(Object.assign({},state,{saveVersion:VERSION,savedAt:Date.now()}));
      if(!raw||raw.length>MAX_IMPORT_BYTES)return false;
      storage.setItem(key,raw);return true;
    }catch(_){return false;}
  }
  function hasSave(storage,key){return validStored(read(storage,key))||validStored(read(storage,key+BACKUP_SUFFIX));}
  function validateImport(raw){
    if(typeof raw!=="string"||raw.length>MAX_IMPORT_BYTES)throw new TypeError("Il file supera il limite consentito.");
    const parsed=parseCandidate(raw);
    if(!parsed)throw new TypeError("Il file non contiene un salvataggio ECLISSI valido.");
    return parsed;
  }
  return {version:VERSION,backupSuffix:BACKUP_SUFFIX,normalize,load,write,hasSave,validateImport};
});