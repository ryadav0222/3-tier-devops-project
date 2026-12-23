const test=require('node:test');const assert=require('node:assert/strict');const role=require('../middleware/roleMiddleware');
test('viewer cannot delete',()=>{let status;const res={status(n){status=n;return this},json(){return this}};role('admin')({user:{role:'viewer'}},res,()=>{throw Error('unexpected')});assert.equal(status,403)});
test('admin can edit',()=>{let allowed=false;role('admin')({user:{role:'admin'}},{},()=>allowed=true);assert.equal(allowed,true)});
