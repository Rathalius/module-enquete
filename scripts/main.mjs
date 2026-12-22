import { MODULE_ID } from "./constants.mjs";
import { registerSocketListeners } from "./socket.mjs";
import { showInvestigationAlert } from "./overlay.mjs";
import {
  registerInvestigationQueries,
  getInvestigations,
  getInvestigationVault,
  pushInvestigationToAllPlayers,
  migrateFromModuleLumiel
} from "./investigations.mjs";
import { InvestigationBoardApp } from "./apps/investigation-board.mjs";

Hooks.once("init", () => {
  console.log(`${MODULE_ID} | Initialisation du Module Enquête — Tableau & Carte Mentale`);

  game.settings.register(MODULE_ID, "playSounds", {
    name: "ENQUETE.Settings.PlaySounds.Name",
    hint: "ENQUETE.Settings.PlaySounds.Hint",
    scope: "client",
    config: true,
    type: Boolean,
    default: true
  });

  game.settings.register(MODULE_ID, "investigations", {
    scope: "world",
    config: false,
    type: Array,
    default: []
  });

  game.settings.register(MODULE_ID, "investigationVault", {
    scope: "world",
    config: false,
    type: Array,
    default: []
  });

  game.settings.register(MODULE_ID, "migratedFromLumiel", {
    scope: "world",
    config: false,
    type: Boolean,
    default: false
  });

  registerInvestigationQueries();
});

Hooks.once("setup", () => {
  game.keybindings.register(MODULE_ID, "openInvestigationBoard", {
    name: "ENQUETE.Keybindings.OpenInvestigationBoard.Name",
    hint: "ENQUETE.Keybindings.OpenInvestigationBoard.Hint",
    editable: [{ key: "KeyE", modifiers: ["Shift"] }],
    onDown: () => {
      InvestigationBoardApp.open();
    }
  });

  const mod = game.modules.get(MODULE_ID);
  if (mod) {
    mod.api = {
      openBoard: (investigationId = null, options = {}) =>
        InvestigationBoardApp.open(investigationId, options),
      openInvestigationBoard: (investigationId = null, options = {}) =>
        InvestigationBoardApp.open(investigationId, options),
      getInvestigations,
      getInvestigationVault,
      pushInvestigationToAllPlayers,
      migrateFromLumiel: (options = {}) => migrateFromModuleLumiel(options),
      showInvestigationAlert
    };
  }
});

Hooks.once("ready", async () => {
  registerSocketListeners();
  if (game.user.isGM) {
    try {
      await migrateFromModuleLumiel({ force: false, silent: false });
    } catch (err) {
      console.warn(`${MODULE_ID} | Échec de la migration automatique depuis module-lumiel:`, err);
    }
  }
});

Hooks.on("getSceneControlButtons", (controls) => {
  const tokenControls = controls.tokens ?? controls.token;
  if (!tokenControls?.tools) return;

  tokenControls.tools["enquete-board"] = {
    name: "enquete-board",
    title: "ENQUETE.Controls.SceneInvestigation",
    icon: "fa-solid fa-magnifying-glass-chart",
    order: 92,
    button: true,
    onChange: () => {
      InvestigationBoardApp.open();
    }
  };
});
