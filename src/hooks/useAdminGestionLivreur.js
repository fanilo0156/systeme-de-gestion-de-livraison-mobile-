import { useEffect, useMemo, useState } from "react";

import { getLivreursApi } from "../api/livreur.api";
import {
  assignLivreurApi,
  getLivraisonsSansLivreurApi,
} from "../api/livraison.api";

import {
  calculerStatistiquesLivreurs,
  extraireListe,
  filtrerEtTrierLivreurs,
  normaliserLivreur,
  normaliserLivraisonSansLivreur,
} from "../utils/adminGestionLivreur.utils";

export function useAdminGestionLivreur(t) {
  const [livreurs, setLivreurs] = useState([]);
  const [livreurSelectionne, setLivreurSelectionne] = useState(null);
  const [recherche, setRecherche] = useState("");

  const [chargement, setChargement] = useState(true);
  const [messageErreur, setMessageErreur] = useState("");
  const [messageSucces, setMessageSucces] = useState("");

  const [livreurAssignation, setLivreurAssignation] = useState(null);
  const [livraisonsSansLivreur, setLivraisonsSansLivreur] = useState([]);
  const [idLivraisonSelectionnee, setIdLivraisonSelectionnee] = useState("");
  const [chargementAssignation, setChargementAssignation] = useState(false);
  const [assignationEnCours, setAssignationEnCours] = useState(false);

  async function actualiserLivreurs() {
    try {
      setChargement(true);
      setMessageErreur("");

      const response = await getLivreursApi();

      const liste = extraireListe(response, [
        "livreurs",
        "users",
        "utilisateurs",
        "data",
        "result",
      ])
        .map(normaliserLivreur)
        .filter((item) => item.id);

      setLivreurs(liste);
    } catch (error) {
      setLivreurs([]);
      setMessageErreur(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          t.error
      );
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => {
    actualiserLivreurs();
  }, []);

  const livreursAffiches = useMemo(() => {
    return filtrerEtTrierLivreurs(livreurs, recherche, t);
  }, [livreurs, recherche, t]);

  const statistiques = useMemo(() => {
    return calculerStatistiquesLivreurs(livreurs);
  }, [livreurs]);

  function ouvrirDetailLivreur(livreur) {
    setLivreurSelectionne(livreur);
  }

  function fermerDetailLivreur() {
    setLivreurSelectionne(null);
  }

  async function ouvrirAssignation(livreur) {
    setMessageErreur("");
    setMessageSucces("");

    if (livreur.disponible !== true) {
      setMessageErreur(t.driverUnavailableError);
      return;
    }

    try {
      setLivreurAssignation(livreur);
      setIdLivraisonSelectionnee("");
      setChargementAssignation(true);

      const response = await getLivraisonsSansLivreurApi();

      const liste = extraireListe(response, [
        "livraisons",
        "data",
        "result",
        "results",
      ])
        .map(normaliserLivraisonSansLivreur)
        .filter((item) => item.id);

      setLivraisonsSansLivreur(liste);
    } catch (error) {
      setLivraisonsSansLivreur([]);
      setMessageErreur(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          t.loadDeliveriesError
      );
    } finally {
      setChargementAssignation(false);
    }
  }

  function fermerAssignation() {
    setLivreurAssignation(null);
    setIdLivraisonSelectionnee("");
    setLivraisonsSansLivreur([]);
    setChargementAssignation(false);
    setAssignationEnCours(false);
  }

  async function confirmerAssignation() {
    if (!livreurAssignation || !idLivraisonSelectionnee) {
      setMessageErreur(t.selectDeliveryError);
      return;
    }

    if (livreurAssignation.disponible !== true) {
      setMessageErreur(t.driverUnavailableError);
      return;
    }

    try {
      setAssignationEnCours(true);
      setMessageErreur("");
      setMessageSucces("");

      await assignLivreurApi(idLivraisonSelectionnee, livreurAssignation.id);

      setMessageSucces(t.assignSuccess);
      fermerAssignation();

      await actualiserLivreurs();
    } catch (error) {
      setMessageErreur(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          t.assignError
      );
    } finally {
      setAssignationEnCours(false);
    }
  }

  return {
    livreursAffiches,
    livreurSelectionne,
    recherche,
    chargement,
    messageErreur,
    messageSucces,
    statistiques,

    livreurAssignation,
    livraisonsSansLivreur,
    idLivraisonSelectionnee,
    chargementAssignation,
    assignationEnCours,

    setRecherche,
    ouvrirDetailLivreur,
    fermerDetailLivreur,
    actualiserLivreurs,

    ouvrirAssignation,
    fermerAssignation,
    confirmerAssignation,
    setIdLivraisonSelectionnee,
  };
}