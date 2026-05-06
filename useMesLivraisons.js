import { useCallback, useEffect, useMemo, useState } from "react";

import {
  getMesLivraisonsApi,
  getLivraisonsTodayApi,
  getLivraisonsByDateApi,
  updateStatutLivraisonApi,
} from "../api/livraison.api";

function extraireListe(payload) {
  if (Array.isArray(payload)) return payload;

  return payload?.livraisons || payload?.data || payload?.result || [];
}

function normaliserTexte(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function obtenirId(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

function obtenirStatut(livraison) {
  return normaliserTexte(livraison?.statut);
}

function estEnAttente(livraison) {
  const statut = obtenirStatut(livraison);

  return (
    statut.includes("attente") ||
    statut === "en_attente" ||
    statut === "pending"
  );
}

function estEnCours(livraison) {
  const statut = obtenirStatut(livraison);

  return (
    statut.includes("cours") ||
    statut === "en_cours" ||
    statut.includes("progress")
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

function estNonTerminee(livraison) {
  return !estTerminee(livraison) && !estAnnulee(livraison);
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

function obtenirDate(livraison) {
  const value =
    livraison?.datePrevueLivraison ||
    livraison?.date_prevue_livraison ||
    livraison?.datePrevue ||
    livraison?.date_prevue ||
    livraison?.createdAt ||
    livraison?.created_at ||
    "";

  const date = new Date(String(value).replace(" ", "T"));
  const time = date.getTime();

  return Number.isNaN(time) ? 0 : time;
}

function calculerStats(livraisons) {
  const liste = Array.isArray(livraisons) ? livraisons : [];
  const nonTerminees = liste.filter(estNonTerminee);

  return {
    total: nonTerminees.length,
    attente: nonTerminees.filter(estEnAttente).length,
    enCours: nonTerminees.filter(estEnCours).length,
    urgentes: nonTerminees.filter((item) => obtenirPriorite(item) >= 4).length,
  };
}

function correspondRecherche(livraison, recherche) {
  const texteRecherche = normaliserTexte(recherche);

  if (!texteRecherche) return true;

  const contenu = normaliserTexte(
    [
      livraison?.nomLivraison,
      livraison?.nom_livraison,
      livraison?.nom,
      livraison?.destination,
      livraison?.statut,
      livraison?.typeVehicule,
      livraison?.type_vehicule,
      livraison?.vehicule,
      livraison?.produits,
      livraison?.description,
    ].join(" ")
  );

  return contenu.includes(texteRecherche);
}

function filtrerParStatut(livraison, filtreStatut) {
  if (filtreStatut === "attente") return estEnAttente(livraison);
  if (filtreStatut === "cours") return estEnCours(livraison);

  return true;
}

function trierLivraisons(livraisons) {
  return [...livraisons].sort((a, b) => {
    const prioriteB = obtenirPriorite(b);
    const prioriteA = obtenirPriorite(a);

    if (prioriteB !== prioriteA) {
      return prioriteB - prioriteA;
    }

    return obtenirDate(a) - obtenirDate(b);
  });
}

function dateValide(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(date || "").trim());
}

export function useMesLivraisons() {
  const [livraisons, setLivraisons] = useState([]);

  const [recherche, setRecherche] = useState("");
  const [filtreStatut, setFiltreStatut] = useState("toutes");
  const [filtreTemps, setFiltreTemps] = useState("toutes");
  const [dateFiltre, setDateFiltre] = useState("");

  const [chargement, setChargement] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [erreur, setErreur] = useState("");
  const [messageSucces, setMessageSucces] = useState("");
  const [confirmationLoading, setConfirmationLoading] = useState(false);

  const chargerLivraisons = useCallback(
    async (mode = "loading") => {
      try {
        if (mode === "refresh") {
          setRefreshing(true);
        } else {
          setChargement(true);
        }

        setErreur("");
        setMessageSucces("");

        let response;

        if (filtreTemps === "today") {
          response = await getLivraisonsTodayApi();
        } else if (filtreTemps === "date" && dateFiltre) {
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
          "Impossible de charger les livraisons.";

        setErreur(message);
      } finally {
        setChargement(false);
        setRefreshing(false);
      }
    },
    [filtreTemps, dateFiltre]
  );

  useEffect(() => {
    chargerLivraisons();
  }, [chargerLivraisons]);

  const livraisonsNonTerminees = useMemo(() => {
    return livraisons.filter(estNonTerminee);
  }, [livraisons]);

  const statistiques = useMemo(() => {
    return calculerStats(livraisons);
  }, [livraisons]);

  const livraisonsFiltrees = useMemo(() => {
    const liste = livraisonsNonTerminees
      .filter((item) => filtrerParStatut(item, filtreStatut))
      .filter((item) => correspondRecherche(item, recherche));

    return trierLivraisons(liste);
  }, [livraisonsNonTerminees, filtreStatut, recherche]);

  const appliquerFiltreAujourdHui = useCallback(() => {
    setFiltreTemps("today");
    setDateFiltre("");
  }, []);

  const appliquerFiltreToutes = useCallback(() => {
    setFiltreTemps("toutes");
    setDateFiltre("");
  }, []);

  const appliquerFiltreDate = useCallback((date) => {
    const cleanDate = String(date || "").trim();

    if (!dateValide(cleanDate)) {
      setErreur("Format de date invalide. Exemple attendu : 2026-04-25");
      return false;
    }

    setErreur("");
    setFiltreTemps("date");
    setDateFiltre(cleanDate);

    return true;
  }, []);

  const confirmerLivraison = useCallback(
    async (livraison) => {
      try {
        setConfirmationLoading(true);
        setErreur("");
        setMessageSucces("");

        const idLivraison = obtenirId(livraison);

        if (!idLivraison) {
          throw new Error("ID livraison introuvable.");
        }

        await updateStatutLivraisonApi(idLivraison, {
          statut: "livre",
          note: "Livraison confirmée depuis l'application mobile.",
        });

        setMessageSucces("Livraison confirmée avec succès.");

        await chargerLivraisons("refresh");

        return {
          success: true,
        };
      } catch (error) {
        const message =
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Impossible de confirmer cette livraison.";

        setErreur(message);

        return {
          success: false,
          message,
        };
      } finally {
        setConfirmationLoading(false);
      }
    },
    [chargerLivraisons]
  );

  return {
    livraisons,
    livraisonsNonTerminees,
    livraisonsFiltrees,
    statistiques,

    recherche,
    setRecherche,

    filtreStatut,
    setFiltreStatut,

    filtreTemps,
    dateFiltre,

    chargement,
    refreshing,
    erreur,
    messageSucces,
    confirmationLoading,

    actualiser: () => chargerLivraisons("refresh"),
    appliquerFiltreToutes,
    appliquerFiltreAujourdHui,
    appliquerFiltreDate,
    confirmerLivraison,
  };
}