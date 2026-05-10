import { useEffect, useState } from "react";

import {
  assignLivreurApi,
  createLivraisonApi,
} from "../api/livraison.api";

import { getLivreursDisponiblesApi } from "../api/livreur.api";
import { getProduitsApi } from "../api/produit.api";

import {
  creerPayloadLivraison,
  extraireListe,
  normaliserLivreurDisponible,
  normaliserProduit,
  obtenirIdLivraisonCreee,
  validerCreationLivraison,
} from "../utils/adminCreateLivraison.utils";

const initialForm = {
  nomLivraison: "",
  destination: "",
  datePrevueLivraison: "",
  heurePrevueLivraison: "",
  priorite: "",
  description: "",
  idLivreur: "",
};

function getInitialProduits() {
  return [
    {
      idProduit: "",
      quantite: "1",
    },
  ];
}

export function useAdminCreateLivraison(t) {
  const [form, setForm] = useState(initialForm);
  const [produitsSelectionnes, setProduitsSelectionnes] =
    useState(getInitialProduits());

  const [produitsDisponibles, setProduitsDisponibles] = useState([]);
  const [livreursDisponibles, setLivreursDisponibles] = useState([]);

  const [chargement, setChargement] = useState(true);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");
  const [succes, setSucces] = useState("");

  function updateField(name, value) {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function updateProduit(index, field, value) {
    setProduitsSelectionnes((prev) =>
      prev.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );
  }

  function ajouterProduit() {
    setProduitsSelectionnes((prev) => [
      ...prev,
      {
        idProduit: "",
        quantite: "1",
      },
    ]);
  }

  function retirerProduit(index) {
    setProduitsSelectionnes((prev) => {
      if (prev.length === 1) return prev;
      return prev.filter((_, itemIndex) => itemIndex !== index);
    });
  }

  async function chargerDonnees() {
    try {
      setChargement(true);
      setErreur("");

      const [produitsResponse, livreursResponse] = await Promise.all([
        getProduitsApi(),
        getLivreursDisponiblesApi(),
      ]);

      const produits = extraireListe(produitsResponse)
        .map(normaliserProduit)
        .filter((item) => item.id && item.nom);

      const livreurs = extraireListe(livreursResponse)
        .map(normaliserLivreurDisponible)
        .filter((item) => item.id);

      setProduitsDisponibles(produits);
      setLivreursDisponibles(livreurs);
    } catch (error) {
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

  async function submit() {
    const validationMessage = validerCreationLivraison(
      form,
      produitsSelectionnes,
      t
    );

    if (validationMessage) {
      setErreur(validationMessage);
      setSucces("");
      return;
    }

    try {
      setEnvoi(true);
      setErreur("");
      setSucces("");

      const payload = creerPayloadLivraison(form, produitsSelectionnes);
      const response = await createLivraisonApi(payload);

      const idLivraisonCreee = obtenirIdLivraisonCreee(response);

      if (idLivraisonCreee && form.idLivreur) {
        await assignLivreurApi(idLivraisonCreee, form.idLivreur);
      }

      setSucces(t.createSuccess);
      setForm(initialForm);
      setProduitsSelectionnes(getInitialProduits());

      await chargerDonnees();
    } catch (error) {
      setErreur(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          t.submitError
      );
    } finally {
      setEnvoi(false);
    }
  }

  useEffect(() => {
    chargerDonnees();
  }, []);

  return {
    form,
    produitsSelectionnes,
    produitsDisponibles,
    livreursDisponibles,
    chargement,
    envoi,
    erreur,
    succes,

    updateField,
    updateProduit,
    ajouterProduit,
    retirerProduit,
    chargerDonnees,
    submit,
  };
}