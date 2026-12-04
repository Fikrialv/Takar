import test from 'node:test';import assert from 'node:assert/strict';import config from '../src/config.mjs';import {evaluate} from '../src/engine.mjs';
test('fixture: profit, margin, cash gap and capacity',()=>{let r=evaluate(config.seed);assert.equal(r.total,13250000);assert.equal(r.profit,6750000);assert.equal(r.margin,33.75);assert.equal(r.gap,2250000);assert.equal(r.capacityGap,0);assert.equal(r.feasible,false)});
test('cash and capacity adequate',()=>assert.equal(evaluate({...config.seed,cash:10000000}).feasible,true));
test('missing costs invalid',()=>assert.equal(evaluate({...config.seed,material:''}).valid,false));
test('invalid quantities and DP rejected',()=>{for(let x of [{quantity:0},{dp:101},{outsourced:501},{price:0},{labor:-1}])assert.equal(evaluate({...config.seed,...x}).valid,false)});
test('unconfirmed external capacity flagged',()=>assert.equal(evaluate({...config.seed,external:0,outsourced:0}).capacityGap,150));
