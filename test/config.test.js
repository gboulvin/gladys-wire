import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConfig, DEFAULT_CONFIG } from '../src/config.js';

test('normalizeConfig returns the defaults when called with no argument', () => {
  assert.deepEqual(normalizeConfig(), DEFAULT_CONFIG);
});

test('normalizeConfig keeps a custom HTTPS address and trims trailing slashes', () => {
  assert.equal(
    normalizeConfig({ api_url: ' https://wire.example.org/api// ' }).api_url,
    'https://wire.example.org/api',
  );
});

test('normalizeConfig refuses a clear-text or blank address (the token travels there)', () => {
  assert.equal(
    normalizeConfig({ api_url: 'http://wire.example.org' }).api_url,
    DEFAULT_CONFIG.api_url,
  );
  assert.equal(normalizeConfig({ api_url: '' }).api_url, DEFAULT_CONFIG.api_url);
  assert.equal(normalizeConfig({ api_url: 42 }).api_url, DEFAULT_CONFIG.api_url);
});
