import api from "./axios";

/**
 * Maka liste livraisons avy amin'ny réponse backend,
 * na inona na inona forme alefany.
 */
function extraireLivraisons(payload) {
  if (Array.isArray(payload)) return payload;

  return payload?.livraisons || payload?.data || payload?.result || [];
}

/**
 * Maka ID livraison na dia miovaova aza ny anaran'ny champ.
 */
function obtenirIdLivraison(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

/**
 * Mamaritra raha livraison terminée/livrée.
 */
function estLivraisonTerminee(livraison) {
  const statut = String(livraison?.statut || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return (
    statut === "livre" ||
    statut === "livree" ||
    statut === "termine" ||
    statut === "terminer" ||
    statut === "delivered"
  );
}

/**
 * MES LIVRAISONS
 *
 * Route backend marina:
 * GET /api/livraisons
 *
 * Ny backend no manivana araka ny token an'ilay livreur connecté.
 */
export async function getMesLivraisonsApi() {
  const response = await api.get("/livraisons");
  return response.data;
}

/**
 * PROCHAINE LIVRAISON
 *
 * Route backend:
 * GET /api/livraisons/next
 *
 * Attendu:
 * - livraison en_attente
 * - priorité max
 * - date proche
 */
export async function getProchaineLivraisonApi() {
  const response = await api.get("/livraisons/next");
  return response.data;
}

/**
 * LIVRAISONS D'AUJOURD'HUI
 *
 * Route backend:
 * GET /api/livraisons/today
 */
export async function getLivraisonsTodayApi() {
  const response = await api.get("/livraisons/today");
  return response.data;
}

/**
 * LIVRAISONS PAR DATE
 *
 * Route backend:
 * GET /api/livraisons/by-date?date=YYYY-MM-DD
 *
 * Exemple:
 * getLivraisonsByDateApi("2026-04-25")
 */
export async function getLivraisonsByDateApi(date) {
  const response = await api.get("/livraisons/by-date", {
    params: {
      date,
    },
  });

  return response.data;
}

/**
 * DETAIL LIVRAISON POUR LIVREUR
 *
 * Important:
 * Chez toi, GET /api/livraisons/:idLivraison est réservé à l'admin.
 * Donc pour le livreur, on appelle GET /api/livraisons,
 * puis on cherche la livraison sélectionnée côté mobile.
 */
export async function getLivraisonDetailApi(idLivraison) {
  const response = await api.get("/livraisons");
  const payload = response.data;

  const livraisons = extraireLivraisons(payload);

  const livraison = livraisons.find(
    (item) => String(obtenirIdLivraison(item)) === String(idLivraison)
  );

  if (!livraison) {
    throw new Error("Livraison introuvable ou accès refusé.");
  }

  return {
    livraison,
  };
}

/**
 * MODIFIER STATUT LIVRAISON
 *
 * Route backend:
 * PUT /api/livraisons/:idLivraison/statut
 *
 * À garder si ton backend autorise le livreur connecté
 * à modifier le statut de ses propres livraisons.
 */
export async function updateStatutLivraisonApi(idLivraison, payload) {
  const response = await api.put(`/livraisons/${idLivraison}/statut`, {
    statut: payload.statut,
    note: payload.note || "",
  });

  return response.data;
}

/**
 * HISTORIQUE LIVREUR
 *
 * Route utilisée:
 * GET /api/livraisons
 *
 * Le backend retourne déjà les livraisons du livreur connecté.
 * Ensuite, on garde seulement les livraisons livrées / terminées.
 */
export async function getHistoriqueLivreurApi() {
  const response = await api.get("/livraisons");
  const payload = response.data;

  const livraisons = extraireLivraisons(payload);

  return {
    livraisons: livraisons.filter(estLivraisonTerminee),
  };
}

/**
 * HISTORIQUE LIVREUR PAR DATE
 *
 * Route utilisée:
 * GET /api/livraisons/by-date?date=YYYY-MM-DD
 *
 * Ensuite, on filtre seulement les livraisons terminées.
 */
export async function getHistoriqueLivreurByDateApi(date) {
  const response = await api.get("/livraisons/by-date", {
    params: {
      date,
    },
  });

  const payload = response.data;
  const livraisons = extraireLivraisons(payload);

  return {
    livraisons: livraisons.filter(estLivraisonTerminee),
  };
}

/**
 * ADMIN MOBILE PLUS TARD
 *
 * Raha admin connecté, backend afaka mamerina toutes les livraisons.
 */
export async function getToutesLivraisonsApi() {
  const response = await api.get("/livraisons");
  return response.data;
}

/**
 * ADMIN MOBILE PLUS TARD
 */
export async function createLivraisonApi(payload) {
  const response = await api.post("/livraisons", payload);
  return response.data;
}