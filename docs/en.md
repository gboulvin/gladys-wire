# Wire

Send Gladys notifications to your Wire encrypted messenger.

## Installation

1. In Gladys, open **Integrations**, then the external integrations store.
2. Search for **Wire** and click **Install**.
3. Wait for the container to start: the integration shows up in the list.

## Configuration

Wire messages are end-to-end encrypted, so the integration posts through a **Wire bot**: create one in your Wire team settings, add it to the conversation that should receive your notifications, and copy its token.

The integration-level field **Bot API address** only needs a change for a private Wire backend (HTTPS only). Then open **My account** in the integration and paste your **Wire bot token**. Use **Send a test message** to check it: the message must appear in your conversation.

## Usage

Once your token is saved, Gladys sends its notifications and answers to your Wire conversation. This is a send-only channel: what you write in Wire is not sent back to Gladys. Images are not forwarded, only text (4096 characters at most). Internet access is required (cloud).

## Scenes and dashboards

The integration declares no scene trigger, action or widget: use the standard Gladys "send a message" scene action, which goes through Wire for users who configured their token.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-wire/issues).
