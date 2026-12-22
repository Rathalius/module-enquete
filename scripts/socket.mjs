import { MODULE_ID, SOCKET_NAME } from "./constants.mjs";
import { showInvestigationAlert } from "./overlay.mjs";

export const SOCKET_EVENTS = {
  OPEN_INVESTIGATION: "OPEN_INVESTIGATION",
  INVESTIGATION_CONCLUSION_SUBMITTED: "INVESTIGATION_CONCLUSION_SUBMITTED",
  INVESTIGATION_ALERT: "INVESTIGATION_ALERT"
};

let socketRegistered = false;

export function emitToSocket(type, payload = {}) {
  game.socket.emit(SOCKET_NAME, {
    type,
    senderId: game.user?.id,
    payload
  });
}

export function registerSocketListeners() {
  if (socketRegistered) return;
  socketRegistered = true;

  game.socket.on(SOCKET_NAME, (message) => {
    const { type, payload } = message ?? {};
    if (!type || !payload) return;

    switch (type) {
      case SOCKET_EVENTS.OPEN_INVESTIGATION: {
        if (game.user.isGM) return;
        const { investigationId, targetUserId } = payload;
        if (targetUserId && targetUserId !== game.user.id) return;
        game.modules.get(MODULE_ID)?.api?.openBoard?.(investigationId ?? null);
        break;
      }

      case SOCKET_EVENTS.INVESTIGATION_CONCLUSION_SUBMITTED: {
        if (!game.user.isGM) return;
        if (payload.alert) {
          showInvestigationAlert(payload.alert);
        }
        if (payload.notification) {
          ui.notifications?.info(payload.notification);
        }
        break;
      }

      case SOCKET_EVENTS.INVESTIGATION_ALERT: {
        const { targetUserIds, alert } = payload;
        if (!alert) return;
        const targetsAll = targetUserIds === "all";
        const targetsMe = Array.isArray(targetUserIds) && targetUserIds.includes(game.user.id);
        if (targetsAll || targetsMe) {
          showInvestigationAlert(alert);
        }
        break;
      }
    }
  });
}
