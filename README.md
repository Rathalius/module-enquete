# Module Enquête — Tableau & Carte Mentale

Module Foundry VTT v14 autonome (compatible **D&D 5e** et **tout autre système**) offrant un tableau d'enquête collaboratif en liège plein écran façon *Simple Quest* / *Silver Palace*.

## Fonctionnalités

- **Tableau en liège plein écran** (basculable en mode fenêtre), infini et sans murs invisibles.
- **Catégories dédiées** : `Preuve / Objet`, **`PNJ`**, **`Suspect`**, **`Victime`**, `Témoignage`, `Observation`, `Document / Archive` et **`Lieu / Scène`**, avec **grands visuels non rognés** (`190 px`, extensibles) pour les **PNJ**, **Suspects**, **Victimes** et **Lieux**.
- **10 styles de fils** avec **contournement automatique des cartes** (ancrage intelligent 4 côtés, virages arrondis) et case à cocher pour **masquer la pastille `…`** sur les fils sans étiquette.
- **Cartes interactives** : molette fluide à l'intérieur des cartes longues (`Ctrl/Cmd + molette` pour zoomer), **redimensionnement libre** (poignée en bas à droite, double-clic pour réinitialiser), **fusion / défusion sans perte** (conserve liens et portraits), **multi-sélection & déplacement groupé**, **aimantation `20px`** (inversable avec `Alt`).
- **Preuves liées aux documents Foundry** : sélection d'Objets / Acteurs / Journaux ou glisser-déposer direct sur le tableau ou le tiroir, ouverture au-dessus du plein écran.
- **Coffre commun inter-enquêtes** et **journal d'activité** avec filtrage par auteur.
- **Cheminement MJ (Secret)** superposé en direct sur le Tableau Joueurs (base protégée, ajout de cartes/fils secrets inter-calques, dévoilement en un clic et concordance souple).
- **Accès rapide** : bouton **Tableau d'Enquête** dans la barre d'outils des Tokens (`fa-magnifying-glass-chart`) ou raccourci **`Shift + E`**.

## Migration automatique depuis Module Lumiel

Lors de la première connexion du **MJ** après activation de **Module Enquête**, toutes les enquêtes (`module-lumiel.investigations`) et les fiches du Coffre commun (`module-lumiel.investigationVault`) existantes sont **copiées automatiquement et sans perte** dans `module-enquete`.

- Les données d'origine dans `module-lumiel` **ne sont jamais supprimées** (elles restent en sauvegarde).
- Si un joueur se connecte avant le MJ, le module lit en lecture seule les anciennes données en attendant la migration.
- Vous pouvez aussi relancer la vérification manuellement depuis la console F12 (MJ) : `game.modules.get("module-enquete").api.migrateFromLumiel({ force: true })`.

## Installation dans Foundry VTT (Manifest URL)

1. Dans Foundry VTT : **Modules complémentaires** → **Installer un module**.
2. Collez cette URL de manifeste :
   `https://github.com/Rathalius/module-enquete/releases/latest/download/module.json`
3. Activez **Module Enquête — Tableau & Carte Mentale** dans votre monde.
