// -----------------------------------------------------------------------------
// Integration configuration, filled in by the user from the manifest
// `config_schema` (fetched with `gladys.getConfig()`, hot-reloaded through
// `gladys.onConfigUpdated()`). Normalized here so the rest of the code never
// deals with `undefined` or a malformed URL.
// -----------------------------------------------------------------------------

// Must stay consistent with the `default` values of the manifest `config_schema`.
export const DEFAULT_CONFIG = {
  // Wire's bot proxy (Roman): it holds the end-to-end encryption on behalf of
  // the bot, so plain HTTPS calls are enough to post in a conversation.
  api_url: 'https://proxy.services.zinfra.io/api',
};

/**
 * Merge the user config with the defaults. A blank or non-HTTPS `api_url` falls
 * back to the default: the bot token is sent there, never over clear text.
 * @param {Record<string, unknown>} raw config returned by the SDK
 */
export function normalizeConfig(raw = {}) {
  const candidate = typeof raw.api_url === 'string' ? raw.api_url.trim().replace(/\/+$/, '') : '';
  return {
    ...DEFAULT_CONFIG,
    api_url: candidate.startsWith('https://') ? candidate : DEFAULT_CONFIG.api_url,
  };
}
