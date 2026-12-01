import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeWarranties,readWarranties,warrantyReferences} from '../lib/warranties.mjs';
import {calculate} from '../lib/core.mjs';
const warranty={id:'a',title:'Coverage',text:'Shop supplied test wording.',scope:'Both'};
test('warranty references deduplicate terms, omit unselected lines and renumber after line removal',()=>{
 const other={...warranty,id:'b',title:'Labor coverage',scope:'Labor'};
 assert.deepEqual(warrantyReferences([{}, {warranty},{warranty:{...warranty,id:'copy'}},{warranty:other}]),{entries:[warranty,other],numbers:[null,1,1,2]});
 assert.deepEqual(warrantyReferences([{warranty:other}]).numbers,[1]);
 assert.deepEqual(readWarranties(null),[]);assert.throws(()=>normalizeWarranties([warranty,warranty]));
});
test('calculation preserves valid warranty text without changing prices or taxes',()=>{
 const item={type:'Part',description:'Part',quantity:2,rateCents:24500,taxable:true,taxRate:6.625,warranty};
 const result=calculate([item],0);assert.equal(result.totalCents,52246);assert.deepEqual(result.items[0].warranty,warranty);
 assert.throws(()=>calculate([{...item,warranty:{...warranty,scope:'Labor'}}],0));
});
