import test from 'node:test';
import assert from 'node:assert/strict';
import {compare} from './compare.ts';
test('Persian and Arabic-Indic digits match without losing leading zeros',()=>{
 assert.equal(compare('کد ۰۰۲۱۸','٠٠٢١٨'),'match');
 assert.equal(compare('کد ۰۰۲۱۸','218'),'missing');
});
test('reverse heuristic uses complete digit runs and gives precedence to exact matches',()=>{
 assert.equal(compare('654321','۱۲۳۴۵۶'),'reversed');
 assert.equal(compare('76543210','۱۲۳۴۵۶'),'missing');
 assert.equal(compare('654321 / 123456','۱۲۳۴۵۶'),'match');
 assert.equal(compare('999','۹۹۹'),'match');
});
test('phrase checks normalize supported whitespace and bidi formatting marks',()=>{
 assert.equal(compare('شماره\n\u200fپیگیری','شماره پیگیری'),'match');
 assert.equal(compare('سلام',''),'blank');
});
