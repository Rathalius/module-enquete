export const MODULE_ID = "module-enquete";
export const LEGACY_MODULE_ID = "module-lumiel";
export const SOCKET_NAME = "module.module-enquete";
export const QUERY_INVESTIGATION_MUTATION = "module-enquete.investigationMutation";

export const CLUE_CATEGORIES = [
  {
    id: "evidence",
    label: "Preuve / Objet",
    icon: "fa-solid fa-fingerprint",
    color: "#fbbf24"
  },
  {
    id: "npc",
    label: "PNJ",
    icon: "fa-solid fa-user-tie",
    color: "#0ea5e9"
  },
  {
    id: "suspect",
    label: "Suspect",
    icon: "fa-solid fa-user-secret",
    color: "#ff3b9a"
  },
  {
    id: "victim",
    label: "Victime",
    icon: "fa-solid fa-skull",
    color: "#dc2626"
  },
  {
    id: "testimony",
    label: "Témoignage",
    icon: "fa-solid fa-comments",
    color: "#38bdf8"
  },
  {
    id: "observation",
    label: "Observation",
    icon: "fa-solid fa-eye",
    color: "#34d399"
  },
  {
    id: "document",
    label: "Document / Archive",
    icon: "fa-solid fa-scroll",
    color: "#f59e0b"
  },
  {
    id: "location",
    label: "Lieu / Scène",
    icon: "fa-solid fa-location-dot",
    color: "#a855f7"
  }
];

export const INVESTIGATION_VERDICT_TYPES = [
  {
    id: "true",
    label: "Vérité / Vraie Conclusion",
    color: "#34d399",
    icon: "fa-solid fa-crown"
  },
  {
    id: "step",
    label: "Déduction intermédiaire",
    color: "#00e5ff",
    icon: "fa-solid fa-lightbulb"
  },
  {
    id: "false_lead",
    label: "Fausse piste / Fin alternative",
    color: "#fb7185",
    icon: "fa-solid fa-triangle-exclamation"
  }
];

export const INVESTIGATION_EDGE_STYLES = [
  { id: "link", label: "Fil rouge — Lien logique", shortLabel: "Rouge (Lien)", css: "is-link", color: "#dc2626", dash: "" },
  { id: "confirmed", label: "Fil vert — Preuve confirmée / Alibi", shortLabel: "Vert (Preuve)", css: "is-confirmed", color: "#059669", dash: "" },
  { id: "contradiction", label: "Fil ambre — Contradiction / Doute", shortLabel: "Ambre (Doute)", css: "is-contradiction", color: "#d97706", dash: "8 5" },
  { id: "ally", label: "Fil bleu — Allié / Relation / Famille", shortLabel: "Bleu (Relation)", css: "is-ally", color: "#2563eb", dash: "" },
  { id: "secret", label: "Fil violet — Complicité / Secret / Magie", shortLabel: "Violet (Secret)", css: "is-secret", color: "#7c3aed", dash: "" },
  { id: "motive", label: "Fil rose — Mobile / Trahison / Conflit", shortLabel: "Rose (Mobile)", css: "is-motive", color: "#db2777", dash: "10 4" },
  { id: "timeline", label: "Fil cyan — Chronologie / Trajet", shortLabel: "Cyan (Trajet)", css: "is-timeline", color: "#0891b2", dash: "2 7" },
  { id: "theory", label: "Fil blanc — Rumeur / Hypothèse fragile", shortLabel: "Blanc (Rumeur)", css: "is-theory", color: "#f8fafc", dash: "5 5" },
  { id: "danger", label: "Fil noir — Menace / Crime / Mortel", shortLabel: "Noir (Crime)", css: "is-danger", color: "#18181b", dash: "" },
  { id: "gold", label: "Fil doré — Piste majeure / Clé", shortLabel: "Or (Clé)", css: "is-gold", color: "#eab308", dash: "" }
];

export function getEdgeStyleInfo(styleId) {
  return INVESTIGATION_EDGE_STYLES.find((s) => s.id === styleId) ?? INVESTIGATION_EDGE_STYLES[0];
}

export function getClueCategoryInfo(categoryId) {
  return CLUE_CATEGORIES.find((c) => c.id === categoryId) ?? CLUE_CATEGORIES[0];
}

export function getVerdictTypeInfo(verdictType) {
  return INVESTIGATION_VERDICT_TYPES.find((v) => v.id === verdictType) ?? INVESTIGATION_VERDICT_TYPES[0];
}
