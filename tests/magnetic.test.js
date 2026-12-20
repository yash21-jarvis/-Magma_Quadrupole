import test from "node:test";import assert from"node:assert/strict";import{magneticForce}from"../js/magneticField.js";
test("field configurations swap horizontal and vertical steering signs",()=>{const a=magneticForce(10,-5,{x:0,y:0},"A"),b=magneticForce(10,-5,{x:0,y:0},"B");assert.equal(a.x,-8);assert.equal(b.x,8);assert.notDeepEqual(a,b)});
