import { useEffect, useMemo, useState } from "react";

import { getToutesLivraisonsApi } from "../api/livraison.api";

import {
  calculerStatistiquesHistorique,
  extraireListeHistorique,
  filtrerHistoriqueAdmin,
  normaliserLivraisonHistorique,
} from "../utils/adminHistorique.utils";

export function useAdminHistorique(t, language) {
  const [livraisons, setLivraisons] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [filtre, setFiltre] = useState("all");

  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  async function actualiserHistorique() {
    try {
      setChargement(true);
      setErreur("");

      const response = await getToutesLivraisonsApi();

      const liste = extraireListeHistorique(response)
        .map(normaliserLivraisonHistorique)
        .filter((item) => item.id);

      setLivraisons(liste);
    } catch (error) {
      setLivraisons([]);
      setErreur(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          t.loadError
      );
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => {
    actualiserHistorique();
  }, []);

  const statistiques = useMemo(() => {
    return calculerStatistiquesHistorique(livraisons, t, language);
  }, [livraisons, t, language]);

  const livraisonsAffichees = useMemo(() => {
    return filtrerHistoriqueAdmin(livraisons, recherche, filtre);
  }, [livraisons, recherche, filtre]);

  return {
    livraisonsAffichees,
    statistiques,
    recherche,
    filtre,
    chargement,
    erreur,

    actualiserHistorique,
    setRecherche,
    setFiltre,
  };
}