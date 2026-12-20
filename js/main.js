import{Game}from"./game.js";
const canvas=document.querySelector("#game-canvas"),interfaceLayer=document.querySelector("#interface-layer");
const game=new Game(canvas,interfaceLayer);
game.states.add("boot",{render(c){c.fillStyle="#171719";c.fillRect(0,0,960,640);c.fillStyle="#442C58";c.fillRect(0,80,960,480);c.fillStyle="#FF641C";c.fillRect(0,540,960,100);c.fillStyle="#42D9E8";c.font="700 36px Cinzel";c.textAlign="center";c.fillText("MAGMA QUADRUPOLE",480,310)}}).enter("boot");game.start();

