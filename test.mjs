import test from "node:test";
import assert from "node:assert/strict";
import {validate} from "./bot.mjs";
const controls=[
  {id:"f0-0",kind:"radio",name:"Weekly",group:"freq"},
  {id:"f0-1",kind:"radio",name:"Daily",group:"freq"},
  {id:"f0-2",kind:"checkbox",name:"Balvenie"},
  {id:"f0-3",kind:"text",name:"Why?"},
  {id:"f0-4",kind:"select",name:"Channel",options:[{value:"department",disabled:false}]},
  {id:"f0-5",kind:"button",name:"Submit",navigation:"finish"}
];
const plan=(...actions)=>({status:"answer",actions:actions.map(a=>({...a,basis:"Profile"})),unknown:[]});
test("accepts supported field actions",()=>{
  assert.equal(validate(plan({id:"f0-0",action:"check"},{id:"f0-2",action:"check"},{id:"f0-3",action:"fill",value:"Tasting new flavors"},{id:"f0-4",action:"select",value:"department"}),controls).length,4);
});
test("rejects invented and duplicate IDs",()=>{
  assert.throws(()=>validate(plan({id:"no",action:"check"}),controls));
  assert.throws(()=>validate(plan({id:"f0-0",action:"check"},{id:"f0-0",action:"check"}),controls));
});
test("rejects conflicting radio choices",()=>{
  assert.throws(()=>validate(plan({id:"f0-0",action:"check"},{id:"f0-1",action:"check"}),controls));
});
test("rejects unrecognized select option",()=>{
  assert.throws(()=>validate(plan({id:"f0-4",action:"select",value:"unknown"}),controls));
});
test("model cannot trigger arbitrary navigation",()=>{
  assert.throws(()=>validate(plan({id:"f0-5",action:"click"}),controls));
});
test("rejects malformed model output",()=>{
  assert.throws(()=>validate({actions:[]},controls));
});
