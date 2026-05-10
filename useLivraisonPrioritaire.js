import { useCallback, useEffect, useState } from "react";

import { getNextLivraisonApi } from "../api/livraison.api";

import {
  extraireLivraisonPrioritaire,
  normaliserLivraisonPrioritaire,
} from "../utils/livraisonPrioritaire.utils";

export function useLivraisonPrioritaire(t) {
  const [livraisonPrioritaire, setLivraisonPrioritaire] = useState(null);
  const [loadingPrioritaire, setLoadingPrioritaire] = useState(true);
  const [errorPrioritaire, setErrorPrioritaire] = useState("");

  const refreshLivraisonPrioritaire = useCallback(async () => {
    try {
      setLoadingPrioritaire(true);
      setErrorPrioritaire("");

      const response = await getNextLivraisonApi();

      console.log("NEXT MOBILE RESPONSE:", response.data);

      const item = extraireLivraisonPrioritaire(response.data);
      const livraisonNormalisee = normaliserLivraisonPrioritaire(item);

      setLivraisonPrioritaire(livraisonNormalisee);
    } catch (error) {
      console.log(
        "NEXT MOBILE ERROR:",
        error?.response?.status,
        error?.response?.data || error.message
      );

      setLivraisonPrioritaire(null);

      if (error?.response?.status === 404) {
        setErrorPrioritaire("");
        return;
      }

      setErrorPrioritaire(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          t?.loadError ||
          "Impossible de charger la livraison prioritaire."
      );
    } finally {
      setLoadingPrioritaire(false);
    }
  }, [t]);

  useEffect(() => {
    refreshLivraisonPrioritaire();
  }, [refreshLivraisonPrioritaire]);

  return {
    livraisonPrioritaire,
    loadingPrioritaire,
    errorPrioritaire,
    refreshLivraisonPrioritaire,
  };
}