import test from 'node:test';import assert from 'node:assert/strict';import {filterItems,itemDescription} from '../src/logic.js';
test('trimmed search filters titles',()=>assert.equal(filterItems([{title:'Vue'}],'  vue ').length,1));
test('empty query returns all rows',()=>assert.equal(filterItems([{title:'A'},{title:'B'}],' ').length,2));
test('missing description has fallback',()=>assert.equal(itemDescription({title:'No description'}),'Описание не указано'));
