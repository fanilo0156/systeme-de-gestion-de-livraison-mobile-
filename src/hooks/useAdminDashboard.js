import { useCallback, useEffect, useMemo, useState } from "react";

import {
  getStatsLivraisonsApi,
  getToutesLivraisonsApi,
} from "../api/livraison.api";

import { getLivreursApi } from "../api/utilisateur.api";

function extraireListe(payload) {
  if (Array.isArray(payload)) return payload;

  return payload?.livraisons || payload?.livreurs || payload?.data || payload?.result || [];
}

function normaliserTexte(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function obtenirIdLivraison(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

function obtenirDateTri(livraison) {
  const value =
    livraison?.dateCreation ||
    livraison?.datePrevueLivraison ||
    livraison?.dateHeureLivraison ||
    "";

  const date = new Date(String(value).replace(" ", "T"));
  const time = date.getTime();

  return Number.isNaN(time) ? 0 : time;
}

function estEnCours(livraison) {
  const statut = normaliserTexte(livraison?.statut);
  return statut === "en_cours" || statut === "encours" || statut === "en cours";
}

function estEnAttente(livraison) {
  const statut = normaliserTexte(livraison?.statut);
  return statut === "en_attente" || statut === "en attente" || statut === "attente";
}

function estLivree(livraison) {
  const statut = normaliserTexte(livraison?.statut);

  return (
    statut === "livre" ||
    statut === "livree" ||
    statut === "termine" ||
    statut === "terminee" ||
    statut === "delivered" ||
    statut === "completed"
  );
}

function estUrgente(livraison) {
  const priorite = Number(livraison?.priorite ?? livraison?.priority ?? 0);
  return priorite >= 4;
}

function lireStat(stats, keys, fallback) {
  for (const key of keys) {
    if (stats?.[key] !== undefined && stats?.[key] !== null) {
      const value = Number(stats[key]);
      return Number.isNaN(value) ? fallback : value;
    }
  }

  return fallback;
}

function calculerStats(livraisons, livreurs, statsBackend) {
  const listeLivraisons = Array.isArray(livraisons) ? livraisons : [];
  const listeLivreurs = Array.isArray(livreurs) ? livreurs : [];

  const calcTotal = listeLivraisons.length;
  const calcAttente = listeLivraisons.filter(estEnAttente).length;
  const calcEnCours = listeLivraisons.filter(estEnCours).length;
  const calcLivrees = listeLivraisons.filter(estLivree).length;
  const calcUrgentes = listeLivraisons.filter(estUrgente).length;

  return {
    totalLivraisons: lireStat(
      statsBackend,
      ["total", "totalLivraisons", "total_livraisons"],
      calcTotal
    ),
    totalLivreurs: listeLivreurs.length,
    enAttente: lireStat(
      statsBackend,
      ["en_attente", "attente", "pending"],
      calcAttente
    ),
    enCours: lireStat(
      statsBackend,
      ["en_cours", "encours", "inProgress"],
      calcEnCours
    ),
    livrees: lireStat(
      statsBackend,
      ["livre", "livrees", "termine", "termines", "completed", "delivered"],
      calcLivrees
    ),
    urgentes: lireStat(
      statsBackend,
      ["urgentes", "urgent", "haute_priorite"],
      calcUrgentes
    ),
  };
}

function trierLivraisonsRecentes(livraisons) {
  return [...livraisons].sort((a, b) => obtenirDateTri(b) - obtenirDateTri(a));
}

export function useAdminDashboard() {
  const [statsBackend, setStatsBackend] = useState({});
  const [livraisons, setLivraisons] = useState([]);
  const [livreurs, setLivreurs] = useState([]);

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

      const [statsResponse, livraisonsResponse, livreursResponse] =
        await Promise.all([
          getStatsLivraisonsApi(),
          getToutesLivraisonsApi(),
          getLivreursApi(),
        ]);

      setStatsBackend(statsResponse || {});
      setLivraisons(extraireListe(livraisonsResponse));
      setLivreurs(extraireListe(livreursResponse));
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Impossible de charger le dashboard admin.";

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
    return calculerStats(livraisons, livreurs, statsBackend);
  }, [livraisons, livreurs, statsBackend]);

  const livraisonsRecentes = useMemo(() => {
    return trierLivraisonsRecentes(livraisons).slice(0, 4);
  }, [livraisons]);

  const livraisonsUrgentes = useMemo(() => {
    return trierLivraisonsRecentes(livraisons.filter(estUrgente)).slice(0, 3);
  }, [livraisons]);

  return {
    statistiques,
    livraisons,
    livreurs,
    livraisonsRecentes,
    livraisonsUrgentes,

    chargement,
    refreshing,
    erreur,

    actualiser: () => chargerDashboard("refresh"),

    obtenirIdLivraison,
  };
}