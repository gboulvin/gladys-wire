# Wire

Senden Sie Gladys-Benachrichtigungen an Ihren verschlüsselten Wire-Messenger.

## Installation

1. Öffnen Sie in Gladys **Integrationen** und dann den Store für externe Integrationen.
2. Suchen Sie **Wire** und klicken Sie auf **Installieren**.
3. Warten Sie, bis der Container gestartet ist: Die Integration erscheint in der Liste.

## Konfiguration

Wire-Nachrichten sind Ende-zu-Ende-verschlüsselt, deshalb sendet die Integration über einen **Wire-Bot**: Erstellen Sie ihn in den Wire-Teameinstellungen, fügen Sie ihn der Unterhaltung hinzu, die Ihre Benachrichtigungen erhalten soll, und kopieren Sie sein Token.

Das Feld **Adresse der Bot-API** müssen Sie nur für ein privates Wire-Backend ändern (nur HTTPS). Öffnen Sie dann **Mein Konto** in der Integration und fügen Sie Ihr **Wire-Bot-Token** ein. Mit **Testnachricht senden** prüfen Sie es: Die Nachricht muss in Ihrer Unterhaltung erscheinen.

## Verwendung

Sobald Ihr Token gespeichert ist, sendet Gladys Benachrichtigungen und Antworten in Ihre Wire-Unterhaltung. Es ist ein reiner Sendekanal: Was Sie in Wire schreiben, kommt nicht bei Gladys an. Bilder werden nicht weitergeleitet, nur Text (höchstens 4096 Zeichen). Internetzugang ist erforderlich (Cloud).

## Szenen und Dashboards

Die Integration stellt keine Szenen-Auslöser, -Aktionen oder Widgets bereit: Verwenden Sie die Standardaktion „Nachricht senden“ von Gladys, die für Nutzer mit konfiguriertem Token über Wire läuft.

## Hilfe

Eine Frage oder ein Problem? Fragen Sie im [Gladys-Community-Forum](https://community.gladysassistant.com) oder öffnen Sie ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-wire/issues).
