import{Game}from"./game.js";
import{VolcanicBackground}from"./background.js";
import{MainMenu}from"./menu.js";
const canvas=document.querySelector("#game-canvas"),interfaceLayer=document.querySelector("#interface-layer");
const game=new Game(canvas,interfaceLayer);
const bg=new VolcanicBackground();let menu;
game.states.add("menu",{enter(){menu=new MainMenu(interfaceLayer,{play:()=>game.states.enter("playing"),levels:()=>game.states.enter("levelSelect"),how:()=>game.states.enter("how"),settings:()=>game.states.enter("settings"),credits:()=>game.states.enter("credits")});menu.show()},exit(){menu?.destroy()},update(d){bg.update(d)},render(c){bg.render(c)}});
game.states.add("playing",{enter(){interfaceLayer.innerHTML='<section class="mq-hud"><div class="hud-row"><div class="hud-panel">EMBER GATE<strong>ION FOCUSING 0/3</strong></div><div class="hud-panel">FIELD <strong>A</strong></div><div class="hud-panel">ENERGY <strong>100</strong></div></div></section>'},exit(){interfaceLayer.innerHTML=""},render(c){bg.render(c)}});
for(const s of ["levelSelect","how","settings","credits"]){game.states.add(s,{enter(){interfaceLayer.innerHTML=`<section class="menu-screen"><div class="stone-panel"><h2>${s.toUpperCase()}</h2><button class="volcanic-button" id="back">BACK</button></div></section>`;interfaceLayer.querySelector("#back").onclick=()=>game.states.enter("menu")},exit(){interfaceLayer.innerHTML=""}})}
game.states.enter("menu");game.start();

