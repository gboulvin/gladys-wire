// Consistency checks between `gladys-assistant-integration.json` and the code.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DEFAULT_CONFIG } from '../src/config.js';

const manifest = JSON.parse(
  await readFile(new URL('../gladys-assistant-integration.json', import.meta.url), 'utf8'),
);
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const indexSource = await readFile(new URL('../index.js', import.meta.url), 'utf8');

const LANGS = ['en', 'fr', 'de', 'es'];

// Every multi-language object of the manifest ({ en, fr, ... }).
function collectTexts(node, path = 'manifest', found = []) {
  if (Array.isArray(node)) {
    node.forEach((item, i) => collectTexts(item, `${path}[${i}]`, found));
  } else if (node && typeof node === 'object') {
    if (typeof node.en === 'string') {
      found.push([path, node]);
    } else {
      for (const [key, value] of Object.entries(node)) collectTexts(value, `${path}.${key}`, found);
    }
  }
  return found;
}

test('Wire is a send-only communication channel on the cloud', () => {
  assert.equal(manifest.type, 'communication');
  assert.deepEqual(manifest.messaging, { receive: false });
  assert.deepEqual(manifest.transports, ['cloud']);
  assert.ok(manifest.contact_schema.some((f) => f.key === 'token' && f.type === 'secret'));
});

test('every manifest action has a registered handler', () => {
  for (const action of manifest.actions) {
    assert.ok(
      indexSource.includes(`onAction('${action.key}'`),
      `manifest action "${action.key}" has no handler`,
    );
  }
});

test('every multi-language text is filled in en, fr, de and es', () => {
  const texts = collectTexts(manifest).filter(([path]) => !path.startsWith('manifest.description'));
  assert.ok(texts.length > 0);
  for (const [path, text] of texts) {
    for (const lang of LANGS) {
      assert.ok(text[lang]?.trim(), `${path}.${lang} is missing`);
    }
  }
});

test('the catalog description holds 10 to 100 characters in en, fr, de and es', () => {
  for (const lang of LANGS) {
    const text = manifest.description[lang];
    assert.ok(text, `description.${lang} is missing`);
    assert.ok(text.length >= 10 && text.length <= 100, `description.${lang}: ${text.length}`);
  }
});

test('communication and cloud-only declarations require a recent Gladys', () => {
  const [major, minor] = manifest.gladys_version
    .match(/(\d+)\.(\d+)\.\d+/)
    .slice(1)
    .map(Number);
  assert.ok(major > 5 || (major === 5 && minor >= 3), manifest.gladys_version);
  assert.ok(manifest.categories.length >= 1 && manifest.categories.length <= 3);
});

test('the template examples are gone', () => {
  for (const field of ['scene_triggers', 'scene_actions', 'widgets']) {
    assert.equal(manifest[field], undefined, `${field} belongs to the template demo`);
  }
});

test('config_schema defaults stay consistent with DEFAULT_CONFIG', () => {
  for (const field of manifest.config_schema) {
    if (field.default !== undefined) {
      assert.equal(DEFAULT_CONFIG[field.key], field.default, field.key);
    }
  }
});

test('section fields are purely presentational', () => {
  for (const section of manifest.config_schema.filter((f) => f.type === 'section')) {
    assert.equal(section.required, undefined);
    assert.equal(section.default, undefined);
    assert.ok(!(section.key in DEFAULT_CONFIG));
    for (const link of section.links ?? []) assert.match(link.url, /^https:\/\//);
  }
});

test('the manifest version is the package version, and the image is tagged with it', () => {
  assert.equal(manifest.version, pkg.version);
  assert.ok(manifest.docker_image.endsWith(`:${manifest.version}`));
});
