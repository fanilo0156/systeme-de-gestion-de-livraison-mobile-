import { useCallback, useEffect, useMemo, useState } from "react";

import {
  getMesLivraisonsApi,
  getLivraisonsTodayApi,
  getLivraisonsByDateApi,
} from "../api/livraison.api";

import {
  calculerStatistiques,
  correspondRecherche,
  dateValide,
  estDansMoisCourant,
  estDansSemaineCourante,
  estLivreeOuTerminee,
  extraireListe,
  obtenirDatePourTri,
} from "../utils/historiqueLivreur.utils";

function filtrerParPeriode(livraison, filtrePeriode) {
  if (filtrePeriode === "week") return estDansSemaineCourante(livraison);
  if (filtrePeriode === "month") return estDansMoisCourant(livraison);

  return true;
}

function trierHistorique(livraisons) {
  return [...livraisons].sort((a, b) => {
    return obtenirDatePourTri(b) - obtenirDatePourTri(a);
  });
}

export function useLivreurHistorique() {
  const [livraisons, setLivraisons] = useState([]);

  const [recherche, setRecherche] = useState("");
  const [filtrePeriode, setFiltrePeriode] = useState("all");
  const [dateFiltre, setDateFiltre] = useState("");

  const [chargement, setChargement] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [erreur, setErreur] = useState("");

  const chargerHistorique = useCallback(
    async (mode = "loading") => {
      try {
        if (mode === "refresh") {
          setRefreshing(true);
        } else {
          setChargement(true);
        }

        setErreur("");

        let response;

        if (filtrePeriode === "today") {
          response = await getLivraisonsTodayApi();
        } else if (filtrePeriode === "date" && dateFiltre) {
          response = await getLivraisonsByDateApi(dateFiltre);
        } else {
          response = await getMesLivraisonsApi();
        }

        const liste = extraireListe(response);

        setLivraisons(liste);
      } catch (error) {
        const message =
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Impossible de charger l’historique.";

        setErreur(message);
      } finally {
        setChargement(false);
        setRefreshing(false);
      }
    },
    [filtrePeriode, dateFiltre]
  );

  useEffect(() => {
    chargerHistorique();
  }, [chargerHistorique]);

  const livraisonsTerminees = useMemo(() => {
    return livraisons.filter(estLivreeOuTerminee);
  }, [livraisons]);

  const livraisonsFiltrees = useMemo(() => {
    const liste = livraisonsTerminees
      .filter((item) => filtrerParPeriode(item, filtrePeriode))
      .filter((item) => correspondRecherche(item, recherche));

    return trierHistorique(liste);
  }, [livraisonsTerminees, filtrePeriode, recherche]);

  const statistiques = useMemo(() => {
    return calculerStatistiques(livraisonsFiltrees);
  }, [livraisonsFiltrees]);

  const appliquerToutes = useCallback(() => {
    setFiltrePeriode("all");
    setDateFiltre("");
  }, []);

  const appliquerAujourdHui = useCallback(() => {
    setFiltrePeriode("today");
    setDateFiltre("");
  }, []);

  const appliquerSemaine = useCallback(() => {
    setFiltrePeriode("week");
    setDateFiltre("");
  }, []);

  const appliquerMois = useCallback(() => {
    setFiltrePeriode("month");
    setDateFiltre("");
  }, []);

  const appliquerDate = useCallback((date) => {
    const cleanDate = String(date || "").trim();

    if (!dateValide(cleanDate)) {
      setErreur("Format de date invalide. Exemple attendu : 2026-04-25");
      return false;
    }

    setErreur("");
    setFiltrePeriode("date");
    setDateFiltre(cleanDate);

    return true;
  }, []);

  return {
    livraisons,
    livraisonsTerminees,
    livraisonsFiltrees,
    statistiques,

    recherche,
    setRecherche,

    filtrePeriode,
    dateFiltre,

    chargement,
    refreshing,
    erreur,

    actualiser: () => chargerHistorique("refresh"),
    appliquerToutes,
    appliquerAujourdHui,
    appliquerSemaine,
    appliquerMois,
    appliquerDate,
  };
}