// -----------------------------------------------------------------------------
// Wire client: post a text message in a Wire conversation, as a bot.
//
// Wire messages are end-to-end encrypted, which no plain HTTPS client can do on
// its own. A Wire bot (created in the Wire team settings, served by the Roman
// proxy) hands the encryption over to the proxy: the bot owns an app token
// bound to ONE conversation, and `POST {api_url}/conversation` with that token
// posts there. Nothing is written to disk and the token is never logged.
// -----------------------------------------------------------------------------

// Wire shows long texts badly and the SDK caps messages at 4096 characters.
export const MAX_TEXT_LENGTH = 4096;
const REQUEST_TIMEOUT_MS = 10_000;

/** Error carrying the HTTP status, so callers can tell a bad token from an outage. */
export class WireError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'WireError';
    this.status = status;
  }
}

/**
 * Post `text` in the conversation the bot `token` is bound to.
 * @param {{ api_url: string }} config
 * @param {string} token Wire bot app token
 * @param {string} text
 * @param {typeof fetch} [fetchImpl] injected by the tests (no network there)
 */
export async function sendWireMessage(config, token, text, fetchImpl = fetch) {
  if (typeof token !== 'string' || token.trim() === '') {
    throw new WireError('Missing Wire bot token', 400);
  }
  if (typeof text !== 'string' || text.trim() === '') {
    throw new WireError('Empty message', 400);
  }
  let response;
  try {
    response = await fetchImpl(`${config.api_url}/conversation`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token.trim()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ type: 'text', text: { data: text.slice(0, MAX_TEXT_LENGTH) } }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    // The cause may echo the request: keep only its name, never the headers.
    throw new WireError(`Wire is unreachable (${err.name})`, 0);
  }
  if (!response.ok) {
    throw new WireError(`Wire refused the message (HTTP ${response.status})`, response.status);
  }
}

/** Multi-language, user-facing explanation of a failed send. */
export function describeFailure(err) {
  if (err instanceof WireError && (err.status === 401 || err.status === 403)) {
    return {
      en: 'Wire rejected the bot token: check it in your Gladys account.',
      fr: 'Wire a refusé le jeton du bot : vérifiez-le dans votre compte Gladys.',
      de: 'Wire hat das Bot-Token abgelehnt: Prüfen Sie es in Ihrem Gladys-Konto.',
      es: 'Wire rechazó el token del bot: compruébelo en su cuenta de Gladys.',
    };
  }
  return {
    en: 'The message could not be delivered to Wire.',
    fr: "Le message n'a pas pu être remis à Wire.",
    de: 'Die Nachricht konnte nicht an Wire zugestellt werden.',
    es: 'No se pudo entregar el mensaje a Wire.',
  };
}
