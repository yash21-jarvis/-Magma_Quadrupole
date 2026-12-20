import test from "node:test";import assert from "node:assert/strict";import{LEVELS,verifyLevel}from"../js/levels.js";
test("five levels are defined and verified solvable",()=>{assert.equal(LEVELS.length,5);LEVELS.forEach(l=>assert.equal(verifyLevel(l),true))});
