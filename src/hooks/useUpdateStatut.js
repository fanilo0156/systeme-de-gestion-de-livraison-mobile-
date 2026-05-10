import { useEffect, useMemo, useState } from "react";

import {
  getLivraisonDetailApi,
  updateStatutLivraisonApi,
} from "../api/livraison.api";

import {
  getUpdateStatusOptions,
  normaliserStatutPourBackend,
  obtenirIdLivraisonUpdate,
  obtenirStatutActuel,
  statutIdentique,
} from "../utils/updateStatut.utils";

export function useUpdateStatut(route, t) {
  const idLivraison = obtenirIdLivraisonUpdate(route);

  const [livraison, setLivraison] = useState(null);
  const [statutSelectionne, setStatutSelectionne] = useState("");
  const [note, setNote] = useState("");

  const [chargement, setChargement] = useState(true);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");
  const [succes, setSucces] = useState("");

  const statusOptions = useMemo(() => getUpdateStatusOptions(t), [t]);

  async function chargerLivraison() {
    if (!idLivraison) {
      setErreur(t?.idMissing || "ID livraison manquant.");
      setChargement(false);
      return;
    }

    try {
      setChargement(true);
      setErreur("");
      setSucces("");

      const response = await getLivraisonDetailApi(idLivraison);
      const item = response?.livraison || response?.data || response;

      setLivraison(item);

      const statutActuel = obtenirStatutActuel(item);
      setStatutSelectionne(statutActuel);
    } catch (error) {
      setErreur(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          t?.apiError ||
          "Erreur API"
      );
    } finally {
      setChargement(false);
    }
  }

  async function mettreAJourStatut() {
    if (!idLivraison) {
      setErreur(t?.idMissing || "ID livraison manquant.");
      return false;
    }

    if (!statutSelectionne) {
      setErreur(t?.statusMissing || "Veuillez choisir un statut.");
      return false;
    }

    const statutBackend = normaliserStatutPourBackend(statutSelectionne);
    const statutActuel = obtenirStatutActuel(livraison);

    if (statutIdentique(statutActuel, statutBackend)) {
      setErreur(
        t?.sameStatusError || "Veuillez choisir un statut différent."
      );
      return false;
    }

    try {
      setEnvoi(true);
      setErreur("");
      setSucces("");

      await updateStatutLivraisonApi(idLivraison, {
        statut: statutBackend,
        note,
      });

      const verificationResponse = await getLivraisonDetailApi(idLivraison);
      const livraisonVerifiee =
        verificationResponse?.livraison ||
        verificationResponse?.data ||
        verificationResponse;

      const statutApresUpdate = obtenirStatutActuel(livraisonVerifiee);

      if (!statutIdentique(statutApresUpdate, statutBackend)) {
        throw new Error(
          "Le serveur a répondu, mais le statut n’a pas été modifié dans la base de données."
        );
      }

      setLivraison(livraisonVerifiee);
      setStatutSelectionne(statutApresUpdate);
      setSucces(t?.updateSuccess || "Statut mis à jour avec succès.");

      return true;
    } catch (error) {
      setErreur(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          t?.updateError ||
          "Impossible de mettre à jour le statut."
      );

      return false;
    } finally {
      setEnvoi(false);
    }
  }

  useEffect(() => {
    chargerLivraison();
  }, [idLivraison]);

  return {
    idLivraison,
    livraison,
    statutSelectionne,
    note,

    chargement,
    envoi,
    erreur,
    succes,

    statusOptions,

    setStatutSelectionne,
    setNote,

    chargerLivraison,
    mettreAJourStatut,
  };
}