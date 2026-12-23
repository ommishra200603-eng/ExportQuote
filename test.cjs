const assert=require('node:assert/strict');
const source=require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
new Function(source);
const calculate=require('node:vm').runInNewContext(source.split('const el=')[0]+';calculate');
const inputs={kg:7000,fx:85,buy:700,pack:18,origin:42000,margin:10,freight:1250,insurance:120,basis:'FOB'};
const a=calculate(inputs),b=calculate({...inputs,basis:'CIF'});
assert.equal(a.unit,9.47);
assert.equal(b.unit,9.69);
assert.equal(b.cost-a.cost,1370);
assert.equal(a.sales,66290);
assert.ok(Math.abs(a.profit-566650)<0.01);
assert.equal(calculate({...inputs,margin:0,buy:850,pack:0,origin:0}).unit,10);
for(let margin=0;margin<99;margin++){
 const r=calculate({...inputs,margin});
 assert.ok(r.actual>=margin-1e-8);
 assert.ok((r.unit-.01)*inputs.kg*(1-margin/100)<r.cost);
}
console.log('Passed FOB, CIF, profit, zero margin and 99 margin checks');
