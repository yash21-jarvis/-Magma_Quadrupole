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
for(const s of ["levelSelect","how","settings","credits"]){game.states.add(s,{enter(){interfaceLayer.innerHTML=`<section class="menu-screen"><div class="stone-panel"><h2>${s.toUpperCase()}</h2><button class="volcanic-button" id="back">BACK</button></div></section>`;interfaceLayer.querySelector("#back").onclick=()=>game.states.enter("menu")},exit(){interfaceLayer.innerHTML=""}})}
game.states.enter("menu");game.start();

