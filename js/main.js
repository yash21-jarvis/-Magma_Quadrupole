import{Game}from"./game.js";
import{VolcanicBackground}from"./background.js";
import{MainMenu}from"./menu.js";
import{Playfield}from"./playfield.js";
const canvas=document.querySelector("#game-canvas"),interfaceLayer=document.querySelector("#interface-layer");
const game=new Game(canvas,interfaceLayer);
const bg=new VolcanicBackground();let menu;
game.states.add("menu",{enter(){menu=new MainMenu(interfaceLayer,{play:()=>game.states.enter("playing"),levels:()=>game.states.enter("levelSelect"),how:()=>game.states.enter("how"),settings:()=>game.states.enter("settings"),credits:()=>game.states.enter("credits")});menu.show()},exit(){menu?.destroy()},update(d){bg.update(d)},render(c){bg.render(c)}});
let playfield;
game.states.add("playing",{enter(){playfield=new Playfield(game,1);playfield.enter()},exit(){playfield?.destroy()},update(d){playfield?.update(d)},render(c){playfield?.render(c)}});
for(let id=2;id<=5;id++)game.states.add(`level${id}`,{enter(){playfield=new Playfield(game,id);playfield.enter()},exit(){playfield?.destroy()},update(d){playfield?.update(d)},render(c){playfield?.render(c)}});
game.states.add("paused",{enter(){interfaceLayer.innerHTML='<section class="menu-screen"><div class="stone-panel"><h2>PAUSED</h2><button class="volcanic-button" id="resume">RESUME</button><button class="volcanic-button" id="menu">MAIN MENU</button></div></section>';interfaceLayer.querySelector("#resume").onclick=()=>game.states.enter("playing");interfaceLayer.querySelector("#menu").onclick=()=>game.states.enter("menu")},exit(){interfaceLayer.innerHTML=""}});
let previousState="playing";addEventListener("keydown",e=>{if(e.code==="Escape"&&["playing","level2","level3","level4","level5"].includes(game.states.currentName)){previousState=game.states.currentName;game.states.enter("paused")}});
for(const s of ["levelSelect","how","settings","credits"]){game.states.add(s,{enter(){interfaceLayer.innerHTML=`<section class="menu-screen"><div class="stone-panel"><h2>${s.toUpperCase()}</h2><button class="volcanic-button" id="back">BACK</button></div></section>`;interfaceLayer.querySelector("#back").onclick=()=>game.states.enter("menu")},exit(){interfaceLayer.innerHTML=""}})}
game.states.add("levelComplete",{enter(){interfaceLayer.innerHTML='<section class="menu-screen"><div class="stone-panel"><h2>LEVEL COMPLETED</h2><p>Energy restored.</p><button class="volcanic-button" id="again">REPLAY LEVEL</button><button class="volcanic-button" id="menu">MAIN MENU</button></div></section>';interfaceLayer.querySelector("#again").onclick=()=>game.states.enter("playing");interfaceLayer.querySelector("#menu").onclick=()=>game.states.enter("menu")},exit(){interfaceLayer.innerHTML=""}});
game.states.add("gameOver",{enter(){interfaceLayer.innerHTML='<section class="menu-screen"><div class="stone-panel"><h2>OBSIDIAN CORE UNSTABLE</h2><button class="volcanic-button" id="again">TRY AGAIN</button><button class="volcanic-button" id="menu">MAIN MENU</button></div></section>';interfaceLayer.querySelector("#again").onclick=()=>game.states.enter("playing");interfaceLayer.querySelector("#menu").onclick=()=>game.states.enter("menu")},exit(){interfaceLayer.innerHTML=""}});
game.states.add("victory",{enter(){interfaceLayer.innerHTML='<section class="menu-screen"><div class="stone-panel"><h1>THE OBSIDIAN FRONTIER IS RESTORED!</h1><button class="volcanic-button" id="again">PLAY AGAIN</button><button class="volcanic-button" id="menu">MAIN MENU</button></div></section>';interfaceLayer.querySelector("#again").onclick=()=>game.states.enter("playing");interfaceLayer.querySelector("#menu").onclick=()=>game.states.enter("menu")},exit(){interfaceLayer.innerHTML=""}});
game.states.enter("menu");game.start();

