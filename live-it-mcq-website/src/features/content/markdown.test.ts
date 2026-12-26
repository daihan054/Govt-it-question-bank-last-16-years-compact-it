/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderMarkdown } from '../../components/markdownRender';

test('maths renders, and a placeholder can never be forged or land inside a tag', () => {
  const html = renderMarkdown('Area $x^2$ and $$y$$', '/base');
  assert.match(html, /class="katex/);
  assert.doesNotMatch(html, /@@M/);
  const forged = renderMarkdown('$a$ [link](https://e.example/@@M0@@) ![@@M0@@](https://e.example/i.png) @@M0@@', '/base');
  assert.doesNotMatch(forged, /href="[^"]*katex/);
  assert.doesNotMatch(forged, /alt="[^"]*katex/);
  assert.equal((forged.match(/class="katex"/g) || []).length, 1);
  const inLink = renderMarkdown('$z$ [see $q$](https://e.example/$q$)', '/base');
  assert.doesNotMatch(inLink, /<a[^>]*<span/);
});

test('raw HTML and script links stay inert', () => {
  const html = renderMarkdown('<img src=x onerror=alert(1)> [x](javascript:alert(1)) <svg onload=alert(1)>', '/base');
  assert.doesNotMatch(html, /<img[^>]*onerror/);
  assert.doesNotMatch(html, /<svg/);
  assert.doesNotMatch(html, /href="javascript:/);
});
