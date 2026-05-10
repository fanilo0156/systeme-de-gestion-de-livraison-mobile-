import { useEffect, useMemo, useState } from "react";

import { getToutesLivraisonsApi } from "../api/livraison.api";

import {
  compterFiltresLivraisons,
  extraireLivraisonsAdmin,
  filtrerLivraisonsAdmin,
} from "../utils/adminLivraisons.utils";

export function useAdminLivraisons(t) {
  const [livraisons, setLivraisons] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [filtre, setFiltre] = useState("all");

  const [chargement, setChargement] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [erreur, setErreur] = useState("");

  async function chargerLivraisons({ pullRefresh = false } = {}) {
    try {
      if (pullRefresh) {
        setRefreshing(true);
      } else {
        setChargement(true);
      }

      setErreur("");

      const response = await getToutesLivraisonsApi();
      const liste = extraireLivraisonsAdmin(response);

      setLivraisons(Array.isArray(liste) ? liste : []);
    } catch (error) {
      setLivraisons([]);
      setErreur(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          t.errorTitle
      );
    } finally {
      setChargement(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    chargerLivraisons();
  }, []);

  const livraisonsFiltrees = useMemo(() => {
    return filtrerLivraisonsAdmin(livraisons, recherche, filtre, t);
  }, [livraisons, recherche, filtre, t]);

  const compteurs = useMemo(() => {
    return compterFiltresLivraisons(livraisons, t);
  }, [livraisons, t]);

  function actualiser() {
    return chargerLivraisons({ pullRefresh: true });
  }

  return {
    livraisons,
    livraisonsFiltrees,
    recherche,
    filtre,
    compteurs,
    chargement,
    refreshing,
    erreur,

    setRecherche,
    setFiltre,
    actualiser,
  };
}