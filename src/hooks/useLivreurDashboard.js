import { useCallback, useEffect, useMemo, useState } from "react";

import {
  getMesLivraisonsApi,
  getProchaineLivraisonApi,
  getLivraisonsTodayApi,
} from "../api/livraison.api";

function extraireListe(payload) {
  if (Array.isArray(payload)) return payload;

  return payload?.livraisons || payload?.data || payload?.result || [];
}

function extraireLivraison(payload) {
  if (!payload) return null;

  if (Array.isArray(payload)) {
    return payload[0] || null;
  }

  return payload?.livraison || payload?.data || payload?.result || payload || null;
}

function normaliserTexte(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function obtenirStatut(livraison) {
  return normaliserTexte(livraison?.statut);
}

function obtenirPriorite(livraison) {
  const priorite =
    livraison?.priorite ??
    livraison?.priority ??
    livraison?.niveauPriorite ??
    0;

  const nombre = Number(priorite);

  if (!Number.isNaN(nombre)) {
    return nombre;
  }

  const texte = normaliserTexte(priorite);

  if (
    texte.includes("tres") ||
    texte.includes("urgent") ||
    texte.includes("haute")
  ) {
    return 5;
  }

  if (texte.includes("moyenne")) return 3;
  if (texte.includes("basse")) return 1;

  return 0;
}

function estEnAttente(livraison) {
  const statut = obtenirStatut(livraison);

  return (
    statut.includes("attente") ||
    statut.includes("pending") ||
    statut === "en_attente"
  );
}

function estEnCours(livraison) {
  const statut = obtenirStatut(livraison);

  return (
    statut.includes("cours") ||
    statut.includes("progress") ||
    statut === "en_cours"
  );
}

function estTerminee(livraison) {
  const statut = obtenirStatut(livraison);

  return (
    statut === "livre" ||
    statut === "livree" ||
    statut === "livré" ||
    statut === "livrée" ||
    statut === "termine" ||
    statut === "terminé" ||
    statut === "terminee" ||
    statut === "terminée" ||
    statut === "delivered"
  );
}

function estAnnulee(livraison) {
  const statut = obtenirStatut(livraison);

  return (
    statut.includes("annul") ||
    statut === "canceled" ||
    statut === "cancelled"
  );
}

function estUrgente(livraison) {
  return obtenirPriorite(livraison) >= 4;
}

function obtenirDate(livraison) {
  const value =
    livraison?.datePrevueLivraison ||
    livraison?.date_prevue_livraison ||
    livraison?.datePrevue ||
    livraison?.date_prevue ||
    livraison?.dateHeureLivraison ||
    livraison?.date_heure_livraison ||
    livraison?.createdAt ||
    livraison?.created_at ||
    "";

  const date = new Date(String(value).replace(" ", "T"));
  const time = date.getTime();

  return Number.isNaN(time) ? 0 : time;
}

function trouverProchaineDepuisListe(livraisons) {
  return [...livraisons]
    .filter((item) => !estTerminee(item) && !estAnnulee(item))
    .sort((a, b) => {
      const prioriteB = obtenirPriorite(b);
      const prioriteA = obtenirPriorite(a);

      if (prioriteB !== prioriteA) {
        return prioriteB - prioriteA;
      }

      return obtenirDate(a) - obtenirDate(b);
    })[0];
}

function trouverDerniereLivraison(livraisons) {
  return [...livraisons]
    .filter(estTerminee)
    .sort((a, b) => obtenirDate(b) - obtenirDate(a))[0];
}

function calculerStats(livraisons) {
  const liste = Array.isArray(livraisons) ? livraisons : [];

  return {
    total: liste.length,
    attente: liste.filter(estEnAttente).length,
    enCours: liste.filter(estEnCours).length,
    terminees: liste.filter(estTerminee).length,
    annulees: liste.filter(estAnnulee).length,
    urgentes: liste.filter(estUrgente).length,
  };
}

function calculerStatsProchaine(prochaineLivraison) {
  if (!prochaineLivraison) {
    return {
      disponible: false,
      priorite: 0,
      estUrgente: false,
      estEnAttente: false,
      estEnCours: false,
      estTerminee: false,
      estAnnulee: false,
    };
  }

  const priorite = obtenirPriorite(prochaineLivraison);

  return {
    disponible: true,
    priorite,
    estUrgente: priorite >= 4,
    estEnAttente: estEnAttente(prochaineLivraison),
    estEnCours: estEnCours(prochaineLivraison),
    estTerminee: estTerminee(prochaineLivraison),
    estAnnulee: estAnnulee(prochaineLivraison),
  };
}

export function useLivreurDashboard() {
  const [livraisons, setLivraisons] = useState([]);
  const [livraisonsDuJour, setLivraisonsDuJour] = useState([]);
  const [prochaineLivraison, setProchaineLivraison] = useState(null);

  const [chargement, setChargement] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [erreur, setErreur] = useState("");

  const chargerDashboard = useCallback(async (mode = "loading") => {
    try {
      if (mode === "refresh") {
        setRefreshing(true);
      } else {
        setChargement(true);
      }

      setErreur("");

      const [livraisonsResult, prochaineResult, todayResult] =
        await Promise.allSettled([
          getMesLivraisonsApi(),
          getProchaineLivraisonApi(),
          getLivraisonsTodayApi(),
        ]);

      let listeLivraisons = [];
      let listeToday = [];
      let prochaine = null;

      if (livraisonsResult.status === "fulfilled") {
        listeLivraisons = extraireListe(livraisonsResult.value);
      }

      if (todayResult.status === "fulfilled") {
        listeToday = extraireListe(todayResult.value);
      }

      if (prochaineResult.status === "fulfilled") {
        prochaine = extraireLivraison(prochaineResult.value);
      }

      if (!prochaine) {
        prochaine = trouverProchaineDepuisListe(listeLivraisons);
      }

      setLivraisons(listeLivraisons);
      setLivraisonsDuJour(listeToday);
      setProchaineLivraison(prochaine || null);

      if (livraisonsResult.status === "rejected") {
        throw livraisonsResult.reason;
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Impossible de charger le dashboard.";

      setErreur(message);
    } finally {
      setChargement(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    chargerDashboard();
  }, [chargerDashboard]);

  const statistiques = useMemo(() => {
    return calculerStats(livraisons);
  }, [livraisons]);

  const statistiquesDuJour = useMemo(() => {
    return calculerStats(livraisonsDuJour);
  }, [livraisonsDuJour]);

  const statistiquesProchaine = useMemo(() => {
    return calculerStatsProchaine(prochaineLivraison);
  }, [prochaineLivraison]);

  const derniereLivraison = useMemo(() => {
    return trouverDerniereLivraison(livraisons);
  }, [livraisons]);

  const livraisonsRecentes = useMemo(() => {
    return [...livraisons]
      .filter((item) => !estTerminee(item) && !estAnnulee(item))
      .sort((a, b) => obtenirDate(a) - obtenirDate(b))
      .slice(0, 3);
  }, [livraisons]);

  return {
    livraisons,
    livraisonsDuJour,
    prochaineLivraison,
    derniereLivraison,
    livraisonsRecentes,

    statistiques,
    statistiquesDuJour,
    statistiquesProchaine,

    chargement,
    refreshing,
    erreur,

    actualiser: () => chargerDashboard("refresh"),
  };
}