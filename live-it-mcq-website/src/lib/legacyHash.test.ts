/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathFromLegacyHash } from './legacyHash';

test('old hash links become real paths', () => {
  assert.equal(pathFromLegacyHash('#/'), '/');
  assert.equal(pathFromLegacyHash('#/subjects'), '/subjects');
  assert.equal(pathFromLegacyHash('#/topic/database'), '/topic/database');
  assert.equal(pathFromLegacyHash('#/topic/database/SQL%20Commands'), '/topic/database/SQL%20Commands');
  assert.equal(pathFromLegacyHash('#/topic/database/'), '/topic/database/all');
  assert.equal(pathFromLegacyHash('#/w/database/'), '/w/database/*');
  assert.equal(pathFromLegacyHash('#/w/database'), '/w/database');
  assert.equal(pathFromLegacyHash('#/w/database/SQL%20Queries'), '/w/database/SQL%20Queries');
  assert.equal(pathFromLegacyHash('#/wread/database/'), '/wread/database/*');
  assert.equal(pathFromLegacyHash('#/wread/database//2'), '/wread/database/*/2');
  assert.equal(pathFromLegacyHash('#/wread/database/Joins/2'), '/wread/database/Joins/2');
  assert.equal(pathFromLegacyHash(''), null);
  assert.equal(pathFromLegacyHash('#section'), null);
});

test('an old hash link never leaves the site', () => {
  for (const h of ['#//evil.example/login', '#/\\evil.example', '#/%2F%2Fevil.example', '#/%5Cevil.example', '#//', '#/topic\u0000x', '#///evil.example']) {
    assert.equal(pathFromLegacyHash(h), '/', h);
  }
  assert.equal(pathFromLegacyHash('#/http://evil.example'), '/http://evil.example');
});
