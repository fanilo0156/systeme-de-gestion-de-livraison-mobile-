import { useEffect, useMemo, useState } from "react";

import { getLivraisonDetailApi } from "../api/livraison.api";

import {
  obtenirIdLivraisonDetail,
  obtenirPrioriteLivraisonDetail,
  obtenirStatutLivraisonDetail,
} from "../utils/adminLivraisonDetail.utils";

export function useAdminLivraisonDetail(route, t) {
  const params = route?.params || {};
  const livraisonInitiale = params.livraisonInitiale || null;
  const idLivraison =
    params.idLivraison || obtenirIdLivraisonDetail(livraisonInitiale);

  const [livraison, setLivraison] = useState(livraisonInitiale);
  const [chargement, setChargement] = useState(!livraisonInitiale);
  const [erreur, setErreur] = useState("");

  async function chargerDetail() {
    if (!idLivraison) {
      setErreur(t.idMissing);
      setChargement(false);
      return;
    }

    try {
      setChargement(true);
      setErreur("");

      const response = await getLivraisonDetailApi(idLivraison);
      const item = response?.livraison || response?.data || response;

      setLivraison(item);
    } catch (error) {
      setErreur(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          t.errorTitle
      );
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => {
    if (!livraisonInitiale) {
      chargerDetail();
    }
  }, [idLivraison]);

  const statut = useMemo(() => {
    if (!livraison) return null;
    return obtenirStatutLivraisonDetail(livraison, t);
  }, [livraison, t]);

  const priorite = useMemo(() => {
    if (!livraison) return null;
    return obtenirPrioriteLivraisonDetail(livraison, t);
  }, [livraison, t]);

  return {
    livraison,
    chargement,
    erreur,
    statut,
    priorite,
    chargerDetail,
  };
}