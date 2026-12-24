const test=require('node:test');const assert=require('node:assert/strict');const s=require('../dist/index.js');
test('legal over formatting',()=>{assert.equal(s.oversFromLegalBalls(0),'0.0');assert.equal(s.oversFromLegalBalls(7),'1.1');assert.equal(s.oversFromLegalBalls(19),'3.1')});
test('prediction buckets and scoring',()=>{assert.equal(s.bucketForRuns(5),'0-5');assert.equal(s.bucketForRuns(6),'6-10');assert.equal(s.bucketForRuns(12),'11+');assert.equal(s.scorePrediction('0-5','0-5'),10);assert.equal(s.scorePrediction('0-5','6-10'),3);assert.equal(s.scorePrediction('0-5','11+'),0)});
test('grounded Q&A guard',()=>{assert.equal(s.isGroundedAnswerable('who is top scorer?',{batters:[{name:'A'}]}),true);assert.equal(s.isGroundedAnswerable('who is top scorer?',{batters:[]}),false)});
