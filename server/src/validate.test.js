import test from "node:test";import assert from "node:assert/strict";import{validateQuiz}from"./validate.js";
const sample=()=>({title:"Demo",questions:[{text:"2+2?",options:["4","5"],correctIndices:[0],timeLimit:20,points:100}]});
test("valid quiz",()=>assert.doesNotThrow(()=>validateQuiz(sample())));
test("requires title",()=>assert.throws(()=>validateQuiz({...sample(),title:""})));
test("requires valid answer",()=>{const x=sample();x.questions[0].correctIndices=[9];assert.throws(()=>validateQuiz(x))});
test("requires two options",()=>{const x=sample();x.questions[0].options=["only"];assert.throws(()=>validateQuiz(x))});
