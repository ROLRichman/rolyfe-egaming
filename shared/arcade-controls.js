(function(){
"use strict";
if(document.getElementById("rolyfeArcadeDock"))return;
const style=document.createElement("style");
style.textContent=`
#rolyfeArcadeDock{position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:99999;display:grid;gap:7px;width:62px}
#rolyfeArcadeDock button{min-height:44px;border:1px solid #47718c;border-radius:13px;background:linear-gradient(145deg,#102a40,#071727);color:#eaf8ff;font:800 11px system-ui;box-shadow:0 5px 18px #0008;touch-action:manipulation}
#rolyfeArcadeDock button:active{transform:scale(.96)}
#rolyfeArcadeDock .dock-toggle{display:none}
#rolyfeArcadeDock.collapsed button:not(.dock-toggle){display:none}
#rolyfeArcadeDock.collapsed{width:54px}
#rolyfeArcadePanel{position:fixed;right:82px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:99999;width:min(290px,calc(100vw - 104px));padding:14px;border:1px solid #4b819b;border-radius:15px;background:linear-gradient(145deg,#102c43,#071523);color:#effaff;box-shadow:0 12px 38px #000b;font:13px/1.5 system-ui}
#rolyfeArcadePanel[hidden]{display:none}
#rolyfeArcadePanel header{display:flex;justify-content:space-between;gap:8px;align-items:center;font-weight:900;color:#74e5ef;margin-bottom:7px}
#rolyfeArcadePanel button{border:0;background:transparent;color:#fff;font-size:18px}
#rolyfeArcadePanel p{margin:0;color:#c1d3e2}
#rolyfeArcadeSizePanel{position:fixed;right:82px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:99999;width:min(270px,calc(100vw - 104px));padding:14px;border:1px solid #4b819b;border-radius:15px;background:linear-gradient(145deg,#102c43,#071523);color:#effaff;box-shadow:0 12px 38px #000b;font:12px/1.5 system-ui}
#rolyfeArcadeSizePanel[hidden]{display:none}
#rolyfeArcadeSizePanel label{display:flex;justify-content:space-between;font-weight:900;color:#74e5ef}
#rolyfeArcadeSizePanel input{width:100%;accent-color:#5de6f4}
#rolyfeArcadeSizePanel small{color:#c1d3e2}
#rolyfeArcadeSizePanel .speedrow{margin-top:10px;padding-top:9px;border-top:1px solid #36566c}
@media(max-width:760px){#rolyfeArcadeDock{right:8px;bottom:calc(8px + env(safe-area-inset-bottom));width:54px;gap:5px}#rolyfeArcadeDock .dock-toggle{display:block;min-height:42px;background:linear-gradient(145deg,#1b536b,#10283d);font-size:15px}#rolyfeArcadeDock button{min-height:40px;font-size:10px}#rolyfeArcadeDock.collapsed{width:54px}#rolyfeArcadePanel,#rolyfeArcadeSizePanel{right:8px;bottom:calc(60px + env(safe-area-inset-bottom));width:min(300px,calc(100vw - 16px));max-height:55svh;overflow:auto}}
@media(max-height:430px) and (orientation:landscape){#rolyfeArcadeDock{right:8px;bottom:8px;gap:4px;width:48px}#rolyfeArcadeDock button{min-height:32px;font-size:9px}#rolyfeArcadePanel,#rolyfeArcadeSizePanel{bottom:8px}}
`;
document.head.appendChild(style);
const dock=document.createElement("nav");dock.id="rolyfeArcadeDock";dock.setAttribute("aria-label","Arcade quick controls");
const toggle=document.createElement("button");toggle.type="button";toggle.className="dock-toggle";toggle.textContent="☰";toggle.setAttribute("aria-label","Show or hide arcade controls");
const top=document.createElement("button");top.type="button";top.textContent="↑ TOP";top.setAttribute("aria-label","Scroll to top");top.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
const mid=document.createElement("button");mid.type="button";mid.textContent="↕ GAME";mid.setAttribute("aria-label","Scroll to game");mid.addEventListener("click",()=>{const target=document.querySelector("canvas")||document.querySelector("#games")||document.querySelector("main")||document.querySelector(".arena-wrap")||document.querySelector(".stage");if(target)target.scrollIntoView({behavior:"smooth",block:"center"})});
const ai=document.createElement("button");ai.type="button";ai.textContent="🧠 AI";ai.setAttribute("aria-label","Open Atlas game guide");
const trophy=document.createElement("button");trophy.type="button";trophy.textContent="🏆";trophy.setAttribute("aria-label","Open RO’Lyfe trophy case");
const size=document.createElement("button");size.type="button";size.textContent="↕ SIZE";size.setAttribute("aria-label","Adjust game screen height");
dock.append(toggle,top,mid,ai,trophy,size);
if(window.matchMedia&&window.matchMedia("(max-width:760px)").matches)dock.classList.add("collapsed");
toggle.addEventListener("click",()=>{dock.classList.toggle("collapsed");toggle.textContent=dock.classList.contains("collapsed")?"☰":"×";});
const panel=document.createElement("section");panel.id="rolyfeArcadePanel";panel.hidden=true;panel.innerHTML='<header><span>🧠 RO’Lyfe Arcade Guide</span><button type="button" aria-label="Close guide">×</button></header><p></p>';
const close=panel.querySelector("button"),copy=panel.querySelector("p");
const sizePanel=document.createElement("section");sizePanel.id="rolyfeArcadeSizePanel";sizePanel.hidden=true;sizePanel.innerHTML='<label for="rolyfeArcadeHeight"><span>GAME SCREEN HEIGHT</span><b id="rolyfeArcadeHeightValue">—</b></label><input id="rolyfeArcadeHeight" type="range" min="300" max="820" step="20" value="520"><small>Adjust the playfield height. In short landscape mode, the game expands to use the available screen width and height.</small><div class="speedrow"><label for="rolyfeArcadeSpeed"><span>GAME SPEED</span><b id="rolyfeArcadeSpeedValue">1.0×</b></label><input id="rolyfeArcadeSpeed" type="range" min="0.5" max="1.8" step="0.1" value="1"><small>Slow the action down or speed the game up.</small></div>';
document.body.appendChild(sizePanel);
const heightInput=sizePanel.querySelector("#rolyfeArcadeHeight"),heightValue=sizePanel.querySelector("#rolyfeArcadeHeightValue"),speedInput=sizePanel.querySelector("#rolyfeArcadeSpeed"),speedValue=sizePanel.querySelector("#rolyfeArcadeSpeedValue");
function gameSurface(){return document.querySelector("#poolTable")||document.querySelector("canvas")||document.querySelector(".stage")||document.querySelector(".arena-wrap")}
if(!gameSurface())size.hidden=true;
function applyHeight(value,save,notify=true){const target=gameSurface();if(!target)return;const landscape=!!(window.matchMedia&&window.matchMedia("(orientation:landscape) and (max-height:620px)").matches);if(target.id==="poolTable"){const parent=target.parentElement;const parentWidth=parent?parent.clientWidth:Infinity;target.style.width=Math.min(parentWidth,landscape?parentWidth:value*2)+"px";target.style.height="auto";heightValue.textContent=landscape?"FULL WIDTH":value+" px";}else{const appliedHeight=landscape?Math.max(value,Math.round(window.innerHeight*.78)):value;target.style.height=appliedHeight+"px";heightValue.textContent=landscape?appliedHeight+" px · LANDSCAPE FIT":value+" px";}if(save){try{localStorage.setItem("rolyfe_arcade_height_"+location.pathname,String(value))}catch(e){}}if(notify)window.dispatchEvent(new Event("resize"))}
try{const saved=Number(localStorage.getItem("rolyfe_arcade_height_"+location.pathname)||0);if(saved>=300&&saved<=820){heightInput.value=String(saved);applyHeight(saved,false)}else{const target=gameSurface();const initial=target?Math.round(target.getBoundingClientRect().height):520;heightInput.value=String(Math.max(300,Math.min(820,initial)));heightValue.textContent=heightInput.value+" px"}}catch(e){heightValue.textContent=heightInput.value+" px"}
window.addEventListener("resize",()=>{if(document.fullscreenElement||document.body.classList.contains("table-lock"))return;try{const saved=Number(localStorage.getItem("rolyfe_arcade_height_"+location.pathname)||0);if(saved>=300&&saved<=820){const target=gameSurface(),before=target?.style.height+"|"+target?.style.width;applyHeight(saved,false,false);const after=target?.style.height+"|"+target?.style.width;if(before!==after)requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")))}}catch(e){}},{passive:true});
heightInput.addEventListener("input",()=>applyHeight(Number(heightInput.value),true));
const speedKey="rolyfe_arcade_speed_"+location.pathname;
try{const savedSpeed=Number(localStorage.getItem(speedKey)||1);if(savedSpeed>=.5&&savedSpeed<=1.8)speedInput.value=String(savedSpeed)}catch(e){}
speedValue.textContent=Number(speedInput.value).toFixed(1)+"×";
speedInput.addEventListener("input",()=>{speedValue.textContent=Number(speedInput.value).toFixed(1)+"×";try{localStorage.setItem(speedKey,String(speedInput.value))}catch(e){}});
size.addEventListener("click",()=>{panel.hidden=true;sizePanel.hidden=!sizePanel.hidden});

const trophyKey="rolyfe_arcade_trophies_v1",saveKey="rolyfe_arcade_savepoints_v1";
function readTrophies(){try{return JSON.parse(localStorage.getItem(trophyKey)||"{}")}catch(e){return {}}}
window.ROLYFE_ARCADE_PROFILE={
 award(name){const all=readTrophies();if(all[name])return false;all[name]=true;try{localStorage.setItem(trophyKey,JSON.stringify(all))}catch(e){}return true},
 getTrophies(){return readTrophies()},
 savePoint(game,data){try{const all=JSON.parse(localStorage.getItem(saveKey)||"{}");all[game]=data;localStorage.setItem(saveKey,JSON.stringify(all));return true}catch(e){return false}},
 loadPoint(game){try{return (JSON.parse(localStorage.getItem(saveKey)||"{}"))[game]||null}catch(e){return null}},
 getSpeed(){try{const n=Number(localStorage.getItem("rolyfe_arcade_speed_"+location.pathname)||1);return Number.isFinite(n)?Math.max(.5,Math.min(1.8,n)):1}catch(e){return 1}}
};
function updateHint(){
 const source=document.querySelector("#guideTip,#atlasTip,#aiStatus,.guide,.aihint");
 const hint=source&&source.textContent.trim();
 copy.textContent=hint||"Read the game controls, watch the level pattern, and save special abilities for the toughest waves. Live cross-game Atlas chat is a separate integration.";
}
ai.addEventListener("click",()=>{sizePanel.hidden=true;panel.querySelector("header span").textContent="🧠 RO’Lyfe Arcade Guide";updateHint();panel.hidden=!panel.hidden});
trophy.addEventListener("click",()=>{sizePanel.hidden=true;
 const all=readTrophies(),names=Object.keys(all).filter(k=>all[k]);
 panel.querySelector("header span").textContent="🏆 RO’Lyfe Trophy Case";
 const catalog=["Classic RO’Lyfe","Ace","EMG","RJ C&D","7Figures"];
 copy.textContent=catalog.map(n=>(all[n]?"🏆 ":"🔒 ")+n).join("  ·  ")+"  |  Saved on this browser only.";
 panel.hidden=!panel.hidden;
});
close.addEventListener("click",()=>panel.hidden=true);
dock.appendChild(panel);
document.body.appendChild(dock);
})();
