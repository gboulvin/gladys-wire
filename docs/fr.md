# Wire

Envoyez les notifications de Gladys sur votre messagerie chiffrée Wire.

## Installation

1. Dans Gladys, ouvrez **Intégrations**, puis le store des intégrations externes.
2. Cherchez **Wire** et cliquez sur **Installer**.
3. Attendez le démarrage du conteneur : l'intégration apparaît dans la liste.

## Configuration

Les messages Wire sont chiffrés de bout en bout : l'intégration publie donc via un **bot Wire**. Créez-en un dans les réglages de votre équipe Wire, ajoutez-le à la conversation qui doit recevoir vos notifications et copiez son jeton.

Le champ **Adresse de l'API des bots** ne se modifie que pour un serveur Wire privé (HTTPS uniquement). Ouvrez ensuite **Mon compte** dans l'intégration et collez votre **Jeton du bot Wire**. Le bouton **Envoyer un message de test** permet de vérifier : le message doit apparaître dans votre conversation.

## Utilisation

Une fois le jeton enregistré, Gladys envoie ses notifications et ses réponses dans votre conversation Wire. C'est un canal d'envoi seul : ce que vous écrivez dans Wire n'est pas renvoyé à Gladys. Les images ne sont pas transmises, seulement le texte (4096 caractères au plus). Un accès Internet est nécessaire (cloud).

## Scènes et tableaux de bord

L'intégration ne déclare ni déclencheur, ni action de scène, ni widget : utilisez l'action de scène standard « envoyer un message » de Gladys, qui passe par Wire pour les utilisateurs ayant configuré leur jeton.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez une issue sur le [dépôt GitHub](https://github.com/gboulvin/gladys-wire/issues).
