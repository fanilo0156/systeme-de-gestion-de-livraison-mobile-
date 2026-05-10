export function extraireListe(payload) {
  if (Array.isArray(payload)) return payload;

  return (
    payload?.produits ||
    payload?.livreurs ||
    payload?.users ||
    payload?.utilisateurs ||
    payload?.data ||
    payload?.result ||
    payload?.results ||
    []
  );
}

export function normaliserProduit(item) {
  return {
    id:
      item?.idproduit ??
      item?.idProduit ??
      item?.id_produit ??
      item?.id ??
      "",
    nom:
      item?.nomProduit ??
      item?.nom_produit ??
      item?.designation ??
      item?.libelle ??
      item?.nom ??
      item?.name ??
      "",
  };
}

export function normaliserLivreurDisponible(item) {
  return {
    id:
      item?.idutilisateur ??
      item?.idUtilisateur ??
      item?.id_livreur ??
      item?.idLivreur ??
      item?.id ??
      "",
    nom: item?.nom ?? item?.name ?? "",
    prenom: item?.prenom ?? item?.firstName ?? "",
    email: item?.email ?? "",
    disponible: item?.disponible ?? item?.available ?? true,
  };
}

export function getNomLivreur(livreur) {
  const fullName = `${livreur?.nom || ""} ${livreur?.prenom || ""}`.trim();

  return fullName || livreur?.email || `Livreur #${livreur?.id}`;
}

export function getPriorityOptions(t) {
  return [
    { value: "5", label: t.priority5 },
    { value: "4", label: t.priority4 },
    { value: "3", label: t.priority3 },
    { value: "2", label: t.priority2 },
    { value: "1", label: t.priority1 },
  ];
}

export function trouverLabel(options, value, fallback = "") {
  const item = options.find((option) => String(option.value) === String(value));

  return item?.label || fallback;
}

export function estDateValideYYYYMMDD(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);

  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;

  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function estHeureValideHHMM(value) {
  if (!/^\d{2}:\d{2}$/.test(value)) {
    return false;
  }

  const [hour, minute] = value.split(":").map(Number);

  return hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59;
}

export function validerCreationLivraison(form, produitsSelectionnes, t) {
  if (!form.nomLivraison.trim()) return t.requiredNom;
  if (!form.destination.trim()) return t.requiredDestination;

  if (!form.datePrevueLivraison) return t.requiredDate;

  if (!estDateValideYYYYMMDD(form.datePrevueLivraison)) {
    return t.invalidDate || "Format date invalide. Utilisez YYYY-MM-DD.";
  }

  if (!form.heurePrevueLivraison) return t.requiredTime;

  if (!estHeureValideHHMM(form.heurePrevueLivraison)) {
    return t.invalidTime || "Format heure invalide. Utilisez HH:mm.";
  }

  if (!form.priorite) return t.requiredPriority;
  if (!form.idLivreur) return t.requiredDriver;

  const lignesValides = produitsSelectionnes.filter((item) => item.idProduit);

  if (!lignesValides.length) return t.requiredProduct;

  const ids = lignesValides.map((item) => String(item.idProduit));
  const idsUniques = new Set(ids);

  if (ids.length !== idsUniques.size) return t.duplicatedProduct;

  const quantiteInvalide = lignesValides.some((item) => {
    const quantite = Number(item.quantite);
    return Number.isNaN(quantite) || quantite <= 0;
  });

  if (quantiteInvalide) return t.requiredQuantity;

  return "";
}

export function creerPayloadLivraison(form, produitsSelectionnes) {
  const idLivreur = Number(form.idLivreur);

  const produits = produitsSelectionnes
    .filter((item) => item.idProduit)
    .map((item) => ({
      idProduit: Number(item.idProduit),
      idproduit: Number(item.idProduit),
      id_produit: Number(item.idProduit),
      quantite: Number(item.quantite),
    }));

  return {
    nomLivraison: form.nomLivraison.trim(),
    nom_livraison: form.nomLivraison.trim(),

    destination: form.destination.trim(),

    datePrevueLivraison: `${form.datePrevueLivraison} ${form.heurePrevueLivraison}:00`,
    date_prevue_livraison: `${form.datePrevueLivraison} ${form.heurePrevueLivraison}:00`,

    priorite: Number(form.priorite),
    description: form.description.trim(),

    idLivreur,
    idlivreur: idLivreur,
    id_livreur: idLivreur,

    produits,
    lignes: produits,
    lignesLivraison: produits,
  };
}

export function obtenirIdLivraisonCreee(response) {
  return (
    response?.idlivraison ||
    response?.idLivraison ||
    response?.id_livraison ||
    response?.livraison?.idlivraison ||
    response?.livraison?.idLivraison ||
    response?.livraison?.id ||
    response?.data?.idlivraison ||
    response?.data?.idLivraison ||
    response?.data?.id ||
    response?.result?.idlivraison ||
    response?.result?.idLivraison ||
    response?.result?.id ||
    response?.id ||
    ""
  );
}