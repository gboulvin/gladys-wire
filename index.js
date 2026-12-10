// -----------------------------------------------------------------------------
// Entry point of the Wire integration (Gladys `communication` type, send-only).
//
// Gladys resolves the target user and hands us their `contact_schema` values
// (their Wire bot token); we post the text in their Wire conversation. All the
// Wire logic lives in src/wire.js. Environment (GLADYS_HOST_API_URL,
// GLADYS_INTEGRATION_TOKEN, GLADYS_INTEGRATION_SELECTOR) is read by the SDK.
// -----------------------------------------------------------------------------

import { GladysIntegration, logger } from '@gladysassistant/integration-sdk';
import { normalizeConfig } from './src/config.js';
import { sendWireMessage } from './src/wire.js';
import { sendTestMessage } from './src/actions.js';

const gladys = new GladysIntegration();

// Current configuration (hot-reloaded via onConfigUpdated).
let config = normalizeConfig();

// --- Outgoing message: Gladys wants to notify a user -------------------------
gladys.onSendMessage(async (contact, message) => {
  logger.info('onSendMessage -> posting to Wire');
  if (message.file) {
    logger.warn('Attached images are not supported by Wire bots: sending the text only');
  }
  try {
    await sendWireMessage(config, contact.token, message.text);
  } catch (err) {
    logger.error(`Wire delivery failed: ${err.message}`);
    // Throw: the SDK acks success:false to Gladys, which reports the failure.
    throw err;
  }
});

// --- Manifest action: "Send a test message" button ---------------------------
gladys.onAction('send_test', (fields) => sendTestMessage(config, fields));

// --- Configuration updated by the user ---------------------------------------
gladys.onConfigUpdated(async (newConfig) => {
  logger.info('onConfigUpdated -> new configuration received');
  config = normalizeConfig(newConfig);
});

gladys.on('connected', async () => {
  try {
    config = normalizeConfig(await gladys.getConfig());
    await gladys.setConnectionStatus(true);
  } catch (err) {
    logger.error('Post-connection initialization failed', err);
    await gladys
      .setConnectionStatus(false, {
        en: 'Initialization failed, check the integration logs.',
        fr: "L'initialisation a échoué, consultez les logs de l'intégration.",
        de: 'Initialisierung fehlgeschlagen, siehe Protokolle der Integration.',
        es: 'Falló la inicialización, revise los registros de la integración.',
      })
      .catch(() => {});
  }
});

gladys.handleShutdown((signal) => {
  logger.info(`Received ${signal} -> graceful shutdown`);
});

logger.info('Starting the Wire integration...');
gladys.connect().catch((err) => {
  logger.error('Initial connection failed', err);
  process.exit(1);
});
