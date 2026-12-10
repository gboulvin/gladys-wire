import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_TEXT_LENGTH, WireError, describeFailure, sendWireMessage } from '../src/wire.js';
import { sendTestMessage } from '../src/actions.js';
import { DEFAULT_CONFIG } from '../src/config.js';

// A fake fetch that records the call: tests never touch the network.
function fakeFetch(status = 200) {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, init });
    return { ok: status >= 200 && status < 300, status };
  };
  return { impl, calls };
}

test('sendWireMessage posts the text with the bot token', async () => {
  const { impl, calls } = fakeFetch();
  await sendWireMessage(DEFAULT_CONFIG, ' secret-token ', 'Hello', impl);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${DEFAULT_CONFIG.api_url}/conversation`);
  assert.equal(calls[0].init.method, 'POST');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer secret-token');
  assert.deepEqual(JSON.parse(calls[0].init.body), { type: 'text', text: { data: 'Hello' } });
});

test('sendWireMessage truncates a text above the limit', async () => {
  const { impl, calls } = fakeFetch();
  await sendWireMessage(DEFAULT_CONFIG, 't', 'x'.repeat(MAX_TEXT_LENGTH + 10), impl);
  assert.equal(JSON.parse(calls[0].init.body).text.data.length, MAX_TEXT_LENGTH);
});

test('sendWireMessage rejects a missing token or an empty text without calling Wire', async () => {
  const { impl, calls } = fakeFetch();
  await assert.rejects(sendWireMessage(DEFAULT_CONFIG, '', 'Hi', impl), WireError);
  await assert.rejects(sendWireMessage(DEFAULT_CONFIG, undefined, 'Hi', impl), WireError);
  await assert.rejects(sendWireMessage(DEFAULT_CONFIG, 't', '  ', impl), WireError);
  assert.equal(calls.length, 0);
});

test('sendWireMessage reports the HTTP status of a refusal', async () => {
  await assert.rejects(sendWireMessage(DEFAULT_CONFIG, 't', 'Hi', fakeFetch(401).impl), {
    name: 'WireError',
    status: 401,
  });
});

test('a network failure never leaks the token in the error', async () => {
  const failing = async () => {
    throw new TypeError('connect failed: Bearer secret-token');
  };
  await assert.rejects(sendWireMessage(DEFAULT_CONFIG, 'secret-token', 'Hi', failing), (err) => {
    assert.ok(!err.message.includes('secret-token'));
    assert.equal(err.status, 0);
    return true;
  });
});

test('describeFailure is multi-language and tells a bad token from an outage', () => {
  const badToken = describeFailure(new WireError('x', 401));
  const outage = describeFailure(new WireError('x', 503));
  for (const text of [badToken, outage]) {
    for (const lang of ['en', 'fr', 'de', 'es']) assert.ok(text[lang]);
  }
  assert.notEqual(badToken.en, outage.en);
});

test('the send_test action answers a message in every language, success or not', async () => {
  const ok = await sendTestMessage(DEFAULT_CONFIG, { token: 't' }, fakeFetch().impl);
  const ko = await sendTestMessage(DEFAULT_CONFIG, { token: 't' }, fakeFetch(403).impl);
  for (const text of [ok, ko]) {
    for (const lang of ['en', 'fr', 'de', 'es']) assert.ok(text[lang]);
  }
  assert.notEqual(ok.en, ko.en);
});
