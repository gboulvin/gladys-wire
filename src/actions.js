// Manifest actions (buttons of the Configuration screen).

import { describeFailure, sendWireMessage } from './wire.js';

const TEST_TEXT = 'Gladys ✔ Wire';

/**
 * `send_test` action: post a short message with the token typed in the field,
 * and say under the button whether Wire accepted it. A failure is a message,
 * not an exception: the user must read why.
 */
export async function sendTestMessage(config, fields, fetchImpl) {
  try {
    await sendWireMessage(config, fields.token, TEST_TEXT, fetchImpl);
  } catch (err) {
    return describeFailure(err);
  }
  return {
    en: 'Test message sent: check your Wire conversation.',
    fr: 'Message de test envoyé : vérifiez votre conversation Wire.',
    de: 'Testnachricht gesendet: Prüfen Sie Ihre Wire-Unterhaltung.',
    es: 'Mensaje de prueba enviado: revise su conversación de Wire.',
  };
}
