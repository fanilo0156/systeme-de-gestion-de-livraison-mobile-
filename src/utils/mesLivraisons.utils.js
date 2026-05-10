export function normaliserTexte(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function obtenirId(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

export function obtenirNom(livraison, t) {
  return (
    livraison?.nomLivraison ||
    livraison?.nom_livraison ||
    livraison?.nom ||
    t.delivery
  );
}

export function obtenirDestination(livraison, t) {
  return livraison?.destination || t.destinationMissing;
}

export function obtenirVehicule(livraison, t) {
  return (
    livraison?.typeVehicule ||
    livraison?.type_vehicule ||
    livraison?.vehicule ||
    t.vehicleMissing
  );
}

export function obtenirDatePrevue(livraison) {
  return (
    livraison?.datePrevueLivraison ||
    livraison?.date_prevue_livraison ||
    livraison?.datePrevue ||
    livraison?.date_prevue ||
    ""
  );
}

export function obtenirPoids(livraison) {
  const poids =
    livraison?.poids ??
    livraison?.poidsTotal ??
    livraison?.poids_total ??
    livraison?.weight ??
    null;

  if (poids === null || poids === undefined || poids === "") return "—";

  return `${poids} kg`;
}

export function obtenirProduits(livraison, t) {
  const quantite =
    livraison?.quantite ??
    livraison?.quantiteTotale ??
    livraison?.totalQuantite ??
    livraison?.nombreProduits ??
    livraison?.produitsCount ??
    null;

  if (quantite) return `${quantite} ${t.products}`;

  if (livraison?.produits) return String(livraison.produits);

  return t.productsMissing;
}

export function obtenirPriorite(livraison, t) {
  const priorite =
    livraison?.priorite ??
    livraison?.priority ??
    livraison?.niveauPriorite ??
    0;

  const nombre = Number(priorite);

  if (nombre >= 5) {
    return {
      label: t.priorityVeryHigh,
      color: "#DC2626",
      bg: "#FEE2E2",
      icon: "arrow-up-bold",
    };
  }

  if (nombre >= 4) {
    return {
      label: t.priorityHigh,
      color: "#DC2626",
      bg: "#FEE2E2",
      icon: "arrow-up-bold",
    };
  }

  if (nombre >= 3) {
    return {
      label: t.priorityMedium,
      color: "#D97706",
      bg: "#FEF3C7",
      icon: "minus",
    };
  }

  return {
    label: t.priorityLow,
    color: "#16A34A",
    bg: "#DCFCE7",
    icon: "arrow-down-bold",
  };
}

export function obtenirStatut(livraison, t) {
  const statut = normaliserTexte(livraison?.statut);

  if (statut.includes("attente")) {
    return {
      label: t.waiting,
      color: "#D97706",
      bg: "#FEF3C7",
      icon: "clock-time-four-outline",
    };
  }

  if (statut.includes("cours")) {
    return {
      label: t.inProgress,
      color: "#2563EB",
      bg: "#DBEAFE",
      icon: "truck-delivery-outline",
    };
  }

  return {
    label: livraison?.statut || t.statusMissing,
    color: "#64748B",
    bg: "#F1F5F9",
    icon: "information-outline",
  };
}

export function formaterDate(value, t) {
  if (!value) return t.dateMissing;

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}