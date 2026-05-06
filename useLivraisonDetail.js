import { useCallback, useEffect, useState } from "react";

import { getLivraisonDetailApi } from "../api/livraison.api";

function extraireLivraison(payload) {
  if (!payload) return null;

  if (Array.isArray(payload)) {
    return payload[0] || null;
  }

  return payload?.livraison || payload?.data || payload?.result || payload || null;
}

export function useLivraisonDetail(idLivraison, livraisonInitiale = null) {
  const [livraison, setLivraison] = useState(livraisonInitiale);
  const [chargement, setChargement] = useState(!livraisonInitiale);
  const [refreshing, setRefreshing] = useState(false);
  const [erreur, setErreur] = useState("");

  const chargerLivraison = useCallback(
    async (mode = "loading") => {
      try {
        if (!idLivraison && !livraisonInitiale) {
          throw new Error("ID livraison manquant.");
        }

        if (mode === "refresh") {
          setRefreshing(true);
        } else if (!livraisonInitiale) {
          setChargement(true);
        }

        setErreur("");

        if (!idLivraison) {
          setLivraison(livraisonInitiale);
          return;
        }

        const response = await getLivraisonDetailApi(idLivraison);
        const detail = extraireLivraison(response);

        if (!detail) {
          throw new Error("Livraison introuvable.");
        }

        setLivraison(detail);
      } catch (error) {
        if (livraisonInitiale) {
          setLivraison(livraisonInitiale);
          setErreur("");
        } else {
          const message =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            "Impossible de charger cette livraison.";

          setErreur(message);
        }
      } finally {
        setChargement(false);
        setRefreshing(false);
      }
    },
    [idLivraison, livraisonInitiale]
  );

  useEffect(() => {
    chargerLivraison();
  }, [chargerLivraison]);

  return {
    livraison,
    chargement,
    refreshing,
    erreur,
    actualiser: () => chargerLivraison("refresh"),
  };
}