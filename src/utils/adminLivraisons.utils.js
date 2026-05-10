export const ADMIN_LIVRAISON_FILTERS = [
  "all",
  "pending",
  "inProgress",
  "delivered",
  "urgent",
];

export function normaliserTexte(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function extraireLivraisonsAdmin(payload) {
  if (Array.isArray(payload)) return payload;

  return (
    payload?.livraisons ||
    payload?.data ||
    payload?.result ||
    payload?.results ||
    []
  );
}

export function obtenirIdLivraison(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

export function obtenirReferenceLivraison(livraison, t) {
  return (
    livraison?.nomLivraison ||
    livraison?.nom_livraison ||
    livraison?.reference ||
    livraison?.ref ||
    `${t.delivery} #${obtenirIdLivraison(livraison)}`
  );
}

export function obtenirDestinationLivraison(livraison, t) {
  return livraison?.destination || t.destinationMissing;
}

export function obtenirVehiculeLivraison(livraison, t) {
  return (
    livraison?.typeVehicule ||
    livraison?.type_vehicule ||
    livraison?.vehicule ||
    t.vehicleMissing
  );
}

export function obtenirPoidsLivraison(livraison, t) {
  const poids =
    livraison?.poids ??
    livraison?.poidsTotal ??
    livraison?.poids_total ??
    livraison?.weight;

  if (poids === undefined || poids === null || poids === "") {
    return t.weightMissing;
  }

  return `${poids} kg`;
}

export function obtenirDateLivraison(livraison, t) {
  const value =
    livraison?.datePrevueLivraison ||
    livraison?.date_prevue_livraison ||
    livraison?.dateCreation ||
    livraison?.date_creation ||
    livraison?.dateHeureLivraison ||
    livraison?.date_heure_livraison ||
    "";

  if (!value) return t.dateMissing;

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function obtenirTimestampLivraison(livraison) {
  const value =
    livraison?.datePrevueLivraison ||
    livraison?.date_prevue_livraison ||
    livraison?.dateCreation ||
    livraison?.date_creation ||
    livraison?.dateHeureLivraison ||
    livraison?.date_heure_livraison ||
    "";

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) return 0;

  return date.getTime();
}

export function obtenirStatutLivraison(livraison, t) {
  const statut = normaliserTexte(livraison?.statut);

  if (
    statut === "en_attente" ||
    statut === "en attente" ||
    statut === "attente" ||
    statut === "pending"
  ) {
    return {
      key: "pending",
      label: t.statusPending,
      color: "#D97706",
      bg: "#FEF3C7",
      icon: "clock-outline",
    };
  }

  if (
    statut === "en_cours" ||
    statut === "encours" ||
    statut === "en cours" ||
    statut === "progress" ||
    statut === "in progress"
  ) {
    return {
      key: "inProgress",
      label: t.statusProgress,
      color: "#2563EB",
      bg: "#DBEAFE",
      icon: "truck-fast-outline",
    };
  }

  if (
    statut === "livre" ||
    statut === "livree" ||
    statut === "delivered"
  ) {
    return {
      key: "delivered",
      label: t.statusDelivered,
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "check-circle-outline",
    };
  }

  if (
    statut === "termine" ||
    statut === "terminee" ||
    statut === "completed"
  ) {
    return {
      key: "delivered",
      label: t.statusCompleted,
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "check-circle-outline",
    };
  }

  if (
    statut === "annule" ||
    statut === "annulee" ||
    statut === "cancelled" ||
    statut === "canceled"
  ) {
    return {
      key: "cancelled",
      label: t.statusCancelled,
      color: "#DC2626",
      bg: "#FEE2E2",
      icon: "close-circle-outline",
    };
  }

  return {
    key: "unknown",
    label: t.statusUnknown,
    color: "#64748B",
    bg: "#E2E8F0",
    icon: "help-circle-outline",
  };
}

export function obtenirPrioriteLivraison(livraison, t) {
  const priorite = Number(livraison?.priorite ?? 0);

  if (priorite === 5) {
    return {
      key: "veryUrgent",
      label: t.priorityVeryUrgent,
      color: "#DC2626",
      bg: "#FEE2E2",
      icon: "alert-octagon-outline",
    };
  }

  if (priorite === 4) {
    return {
      key: "urgent",
      label: t.priorityUrgent,
      color: "#EA580C",
      bg: "#FFEDD5",
      icon: "alert-circle-outline",
    };
  }

  if (priorite === 3) {
    return {
      key: "normal",
      label: t.priorityNormal,
      color: "#2563EB",
      bg: "#DBEAFE",
      icon: "minus-circle-outline",
    };
  }

  if (priorite === 2) {
    return {
      key: "low",
      label: t.priorityLow,
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "arrow-down-bold-circle-outline",
    };
  }

  if (priorite === 1) {
    return {
      key: "veryLow",
      label: t.priorityVeryLow,
      color: "#64748B",
      bg: "#E2E8F0",
      icon: "arrow-down-circle-outline",
    };
  }

  return {
    key: "unknown",
    label: t.notProvided || "—",
    color: "#64748B",
    bg: "#E2E8F0",
    icon: "help-circle-outline",
  };
}

export function estLivraisonUrgente(livraison) {
  return Number(livraison?.priorite ?? 0) >= 4;
}

export function filtrerLivraisonsAdmin(livraisons, recherche, filtre, t) {
  const keyword = normaliserTexte(recherche);

  return livraisons
    .filter((livraison) => {
      const statut = obtenirStatutLivraison(livraison, t);
      const urgent = estLivraisonUrgente(livraison);

      if (filtre === "pending" && statut.key !== "pending") return false;
      if (filtre === "inProgress" && statut.key !== "inProgress") return false;
      if (filtre === "delivered" && statut.key !== "delivered") return false;
      if (filtre === "urgent" && !urgent) return false;

      if (!keyword) return true;

      const searchable = normaliserTexte(
        [
          obtenirReferenceLivraison(livraison, t),
          obtenirDestinationLivraison(livraison, t),
          obtenirVehiculeLivraison(livraison, t),
          livraison?.statut,
          livraison?.description,
          livraison?.idlivraison,
          livraison?.id,
        ].join(" ")
      );

      return searchable.includes(keyword);
    })
    .sort((a, b) => obtenirTimestampLivraison(b) - obtenirTimestampLivraison(a));
}

export function compterFiltresLivraisons(livraisons, t) {
  return {
    all: livraisons.length,
    pending: livraisons.filter(
      (item) => obtenirStatutLivraison(item, t).key === "pending"
    ).length,
    inProgress: livraisons.filter(
      (item) => obtenirStatutLivraison(item, t).key === "inProgress"
    ).length,
    delivered: livraisons.filter(
      (item) => obtenirStatutLivraison(item, t).key === "delivered"
    ).length,
    urgent: livraisons.filter(estLivraisonUrgente).length,
  };
}