const canvas=document.querySelector("#game-canvas");
const context=canvas.getContext("2d");
const interfaceLayer=document.querySelector("#interface-layer");
const W=960,H=640;
function resize(){const r=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(innerWidth*r);canvas.height=Math.round(innerHeight*r);canvas.scale=Math.min(canvas.width/W,canvas.height/H);canvas.ox=(canvas.width-W*canvas.scale)/2;canvas.oy=(canvas.height-H*canvas.scale)/2}
window.addEventListener("resize",resize);resize();
function frame(){context.setTransform(1,0,0,1,0,0);context.fillStyle="#171719";context.fillRect(0,0,canvas.width,canvas.height);context.save();context.translate(canvas.ox,canvas.oy);context.scale(canvas.scale,canvas.scale);context.fillStyle="#442C58";context.fillRect(0,0,W,H);context.fillStyle="#171719";for(let y=0;y<H;y+=80)context.fillRect(0,y,W,16);context.fillStyle="#FF641C";context.fillRect(0,540,W,100);context.fillStyle="#42D9E8";context.font="700 36px Cinzel";context.textAlign="center";context.fillText("MAGMA QUADRUPOLE",480,310);context.restore();requestAnimationFrame(frame)}
requestAnimationFrame(frame);

