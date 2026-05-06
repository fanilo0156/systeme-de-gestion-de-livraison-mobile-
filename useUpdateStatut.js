import { useCallback, useEffect, useMemo, useState } from "react";

import {
  getLivraisonDetailApi,
  updateStatutLivraisonApi,
} from "../api/livraison.api";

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

function normaliserStatutPourBackend(statut) {
  const value = normaliserTexte(statut);

  if (value === "attente" || value === "en_attente") return "en_attente";
  if (value === "cours" || value === "en_cours") return "en_cours";

  if (
    value === "livre" ||
    value === "livree" ||
    value === "livré" ||
    value === "livrée" ||
    value === "delivered"
  ) {
    return "livre";
  }

  return statut;
}

export function useUpdateStatut(idLivraison) {
  const [livraison, setLivraison] = useState(null);
  const [nouveauStatut, setNouveauStatut] = useState("");

  const [chargement, setChargement] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [erreur, setErreur] = useState("");
  const [messageSucces, setMessageSucces] = useState("");

  const chargerLivraison = useCallback(
    async (mode = "loading") => {
      try {
        if (!idLivraison) {
          throw new Error("ID livraison manquant.");
        }

        if (mode === "refresh") {
          setRefreshing(true);
        } else {
          setChargement(true);
        }

        setErreur("");

        const response = await getLivraisonDetailApi(idLivraison);
        const detail = extraireLivraison(response);

        if (!detail) {
          throw new Error("Livraison introuvable.");
        }

        const statutActuel = normaliserStatutPourBackend(
          detail?.statut || "en_cours"
        );

        setLivraison(detail);
        setNouveauStatut(statutActuel);
      } catch (error) {
        const message =
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Impossible de charger cette livraison.";

        setErreur(message);
      } finally {
        setChargement(false);
        setRefreshing(false);
      }
    },
    [idLivraison]
  );

  useEffect(() => {
    chargerLivraison();
  }, [chargerLivraison]);

  const peutMettreAJour = useMemo(() => {
    return Boolean(idLivraison && nouveauStatut && !updating);
  }, [idLivraison, nouveauStatut, updating]);

  const mettreAJourStatut = useCallback(async () => {
    try {
      if (!idLivraison) {
        throw new Error("ID livraison manquant.");
      }

      if (!nouveauStatut) {
        throw new Error("Veuillez choisir un statut.");
      }

      setUpdating(true);
      setErreur("");
      setMessageSucces("");

      const statutBackend = normaliserStatutPourBackend(nouveauStatut);

      await updateStatutLivraisonApi(idLivraison, {
        statut: statutBackend,
      });

      setLivraison((current) => {
        if (!current) return current;

        return {
          ...current,
          statut: statutBackend,
        };
      });

      setNouveauStatut(statutBackend);
      setMessageSucces("Statut mis à jour avec succès.");

      return {
        success: true,
        statut: statutBackend,
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Impossible de mettre à jour le statut.";

      setErreur(message);

      return {
        success: false,
        message,
      };
    } finally {
      setUpdating(false);
    }
  }, [idLivraison, nouveauStatut]);

  return {
    livraison,
    nouveauStatut,
    setNouveauStatut,

    chargement,
    refreshing,
    updating,
    erreur,
    messageSucces,
    peutMettreAJour,

    actualiser: () => chargerLivraison("refresh"),
    mettreAJourStatut,
  };
}