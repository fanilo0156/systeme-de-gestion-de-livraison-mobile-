import api from "./axios";

//  Maka liste livraisons avy amin'ny réponse backend,na inona na inona forme alefany.
function extraireLivraisons(payload) {
  if (Array.isArray(payload)) return payload;

  return payload?.livraisons || payload?.data || payload?.result || [];
}

// Maka ID livraison na dia miovaova aza ny anaran'ny champ.
function obtenirIdLivraison(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}


//Mamaritra raha livraison terminée/livrée.
function estLivraisonTerminee(livraison) {
  const statut = String(livraison?.statut || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return (
    statut === "livre" ||
    statut === "livree" ||
    statut === "termine" ||
    statut === "terminee" ||
    statut === "terminer" ||
    statut === "delivered" ||
    statut === "completed"
  );
}


/*MES LIVRAISONS
Route backend:
GET /api/livraisons
Ny backend no manivana araka ny token an'ilay utilisateur connecté.
Raha livreur connecté dia miverina ny livraisons an'ilay livreur.*/
export async function getMesLivraisonsApi() {
  const response = await api.get("/livraisons");
  return response.data;
}

/**
 * DETAIL LIVRAISON POUR LIVREUR
 *
 * Chez toi, GET /api/livraisons/:idLivraison est réservé à l'admin.
 * Donc pour le livreur, on appelle GET /api/livraisons,
 * puis on cherche la livraison sélectionnée côté mobile.
 */
export async function getLivraisonDetailApi(idLivraison) {
  if (!idLivraison) {
    throw new Error("ID livraison manquant.");
  }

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
MODIFIER STATUT LIVRAISON
Route backend:
 PUT /api/livraisons/:idLivraison/statut
 Payload attendu:
 {
   statut: "en_attente" | "en_cours" | "livre"
 }
 */
export async function updateStatutLivraisonApi(idLivraison, payload) {
  if (!idLivraison) {
    throw new Error("ID livraison manquant.");
  }

  const statut = payload?.statut || payload?.status || payload?.nouveauStatut;

  if (!statut) {
    throw new Error("Statut manquant.");
  }

  const response = await api.put(`/livraisons/${idLivraison}/statut`, {
    statut,
    status: statut,
    nouveauStatut: statut,
    note: payload?.note || "",
  });

  return response.data;
}

/**
 * PROCHAINE LIVRAISON PRIORITAIRE
 * Route backend:
 * GET /api/livraisons/next
 *
 * Si EXPO_PUBLIC_API_URL contient déjà /api:
 * api.get("/livraisons/next")
 */
export const getNextLivraisonApi = () => {
  return api.get("/livraisons/next");
};

/**
 * Ancien nom conservé pour compatibilité.
 * Aza atao miantso getNextLivraisonApi raha miteraka boucle.
 */
export async function getProchaineLivraisonApi() {
  const response = await api.get("/livraisons/next");
  return response.data;
}

/**Route backend:
 GET /api/livraisons/today */

export async function getLivraisonsTodayApi() {
  const response = await api.get("/livraisons/today");
  return response.data;
}

/**LIVRAISONS PAR DATE
Route backend:
 GET /api/livraisons/by-date?date=YYYY-MM-DD
Exemple:
getLivraisonsByDateApi("2026-04-25")
 */
export async function getLivraisonsByDateApi(date) {
  if (!date) {
    throw new Error("Date manquante.");
  }

  const response = await api.get("/livraisons/by-date", {
    params: {
      date,
    },
  });

  return response.data;
}

/**HISTORIQUE LIVREUR
Route utilisée:
GET /api/livraisons
 Ny backend mamerina ny livraisons an'ilay livreur connecté.
 Avy eo côté mobile no mitazona uniquement livré / terminé.
 */
export async function getHistoriqueLivreurApi() {
  const response = await api.get("/livraisons");
  const payload = response.data;
  const livraisons = extraireLivraisons(payload);

  return {
    livraisons: livraisons.filter(estLivraisonTerminee),
  };
}

/*HISTORIQUE LIVREUR PAR DATE
Route utilisée:
 GET /api/livraisons/by-date?date=YYYY-MM-DD
 Ensuite, on filtre seulement les livraisons terminées/livrées.
 */
export async function getHistoriqueLivreurByDateApi(date) {
  if (!date) {
    throw new Error("Date manquante.");
  }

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

/**ADMIN MOBILE PLUS TARD
Raha admin connecté, backend afaka mamerina toutes les livraisons.
 */
export async function getToutesLivraisonsApi() {
  const response = await api.get("/livraisons");
  return response.data;
}

/**ADMIN MOBILE PLUS TARD
Créer livraison.
 */
export async function createLivraisonApi(payload) {
  const response = await api.post("/livraisons", payload);
  return response.data;
}

/**
 * ASSIGNER LIVREUR À UNE LIVRAISON
 * Route backend attendue:
 * PUT /api/livraisons/:idLivraison/assign
 *
 * Payload envoyé avec plusieurs noms possibles pour être compatible
 * avec le backend si le controller utilise idLivreur, idlivreur ou id_livreur.
 */
export async function assignLivreurApi(idLivraison, idLivreur) {
  if (!idLivraison) {
    throw new Error("ID livraison manquant.");
  }

  if (!idLivreur) {
    throw new Error("ID livreur manquant.");
  }

  const response = await api.put(`/livraisons/${idLivraison}/assign`, {
    idLivreur: Number(idLivreur),
    idlivreur: Number(idLivreur),
    id_livreur: Number(idLivreur),
  });

  return response.data;
}
export async function getStatsLivraisonsApi() {
  const response = await api.get("/livraisons/stats");
  return response.data;
}

export async function getLivraisonsSansLivreurApi() {
  const response = await api.get("/livraisons");
  const payload = response.data;
  const livraisons = extraireLivraisons(payload);

  return {
    livraisons: livraisons.filter((livraison) => {
      const idLivreur =
        livraison?.idLivreur ??
        livraison?.idlivreur ??
        livraison?.id_livreur ??
        null;

      return (
        idLivreur === null ||
        idLivreur === undefined ||
        idLivreur === "" ||
        Number(idLivreur) === 0
      );
    }),
  };
}

