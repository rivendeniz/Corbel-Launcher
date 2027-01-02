import test from 'node:test';
import assert from 'node:assert/strict';
import {indexRecipes,localBook,recipeQuery} from './recipes.js';
import gateway from '../corbel-ai/gateway.mjs';
const legacy={type:'crafting_shaped',pattern:['X','S'],key:{X:[{item:'minecraft:coal'},{item:'minecraft:charcoal'}],S:{item:'minecraft:stick'}},result:{item:'minecraft:torch',count:4}};
const sample={version:'26.4',tr:{'block.minecraft.torch':'Meşale'},recipes:{torch:legacy,other:{type:'minecraft:crafting_shapeless',ingredients:['minecraft:a','minecraft:a'],result:{id:'minecraft:b'}},fired:{type:'minecraft:smelting',ingredient:'#minecraft:iron_tool_materials',result:'minecraft:output'},pot:{type:'minecraft:brewing',input:{item:'minecraft:potion'},reagent:{item:'minecraft:wart'},output:{id:'minecraft:potion',components:{'minecraft:potion_contents':{potion:'minecraft:strength'}}}}},tags:{iron_tool_materials:['minecraft:iron_ingot']}};
test('selected Java data and exact quantities across schema variants',()=>{
 const b=indexRecipes(sample);
 assert.match(b.answer(recipeQuery('Minecraft’ta MEŞALE nasıl yapılır?')),/4 × Meşale.*\n.*\ncoal \/ charcoal\nstick/);
 assert.match(b.answer('b'),/2 × a/);
 assert.match(b.answer('output'),/iron ingot/);
 assert.match(b.answer('pot'),/strength/);
 assert.match(b.answer('torch','1.20.1 meşale tarifi'),/Seçili sürüm/);
 assert.match(b.answer('torch','Bedrock meşale tarifi'),/yalnız Java/);
 assert.equal(recipeQuery('Merhaba'),null);
 assert.match(indexRecipes({...sample,recipes:{}}).answer('torch'),/bulunamadı/);
});
test('cache cannot serve the old profile after a switch',async()=>{
 let id='test1',reads=0;
 const source={profile:()=>({id,version:'26.4'}),read:async()=>{reads++;return sample}};
 const first=localBook(source);id='test2';await assert.rejects(first,/Profil değişti/);
 await Promise.all([localBook(source),localBook(source)]);
 assert.equal(reads,2);
});
test('gateway only forwards the fixed operation and no client cookies',async()=>{
 let count=0;
 const env={SERVICE:{fetch(url,options){count++;assert.equal(url,'https://internal/chat');assert.equal(options.headers.cookie,undefined);return Response.json({reply:'ok'})}}};
 const input=(path,token)=>new Request('https://unit.invalid/'+path,{method:'POST',headers:{authorization:token,cookie:'test'},body:'{}'});
 assert.equal((await gateway.fetch(input('other','Bearer synthetic'),env)).status,404);
 assert.equal((await gateway.fetch(input('v1/query',''),env)).status,401);
 assert.equal((await gateway.fetch(input('v1/query','Bearer synthetic'),env)).status,200);
 assert.equal(count,1);
});
