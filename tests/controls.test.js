import test from "node:test";
import assert from "node:assert/strict";
import { Controls } from "../js/controls.js";

test("documented gameplay keys dispatch actions",()=>{
  const listeners=new Map();
  globalThis.addEventListener=(name,handler)=>listeners.set(name,handler);
  globalThis.removeEventListener=(name)=>listeners.delete(name);
  const actions=[];
  const controls=new Controls(action=>actions.push(action));
  for(const code of ["KeyE","KeyQ","KeyF","Space","Escape","KeyR"]){
    listeners.get("keydown")({code,preventDefault(){}});
  }
  assert.deepEqual(actions,["field","unit","protect","interact","pause","restart"]);
  assert.deepEqual(controls.movement(),{x:0,y:0});
  controls.destroy();
  delete globalThis.addEventListener;
  delete globalThis.removeEventListener;
});

test("WASD and arrow movement keys are combined",()=>{
  const listeners=new Map();
  globalThis.addEventListener=(name,handler)=>listeners.set(name,handler);
  globalThis.removeEventListener=(name)=>listeners.delete(name);
  const controls=new Controls(()=>{});
  listeners.get("keydown")({code:"KeyD",preventDefault(){}});
  listeners.get("keydown")({code:"ArrowUp",preventDefault(){}});
  assert.deepEqual(controls.movement(),{x:1,y:-1});
  controls.destroy();
  delete globalThis.addEventListener;
  delete globalThis.removeEventListener;
});
