export function normaliserTexteLivraisonDetail(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function obtenirIdLivraisonDetail(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

export function obtenirReferenceLivraisonDetail(livraison, t) {
  return (
    livraison?.nomLivraison ||
    livraison?.nom_livraison ||
    livraison?.reference ||
    livraison?.ref ||
    `Livraison #${obtenirIdLivraisonDetail(livraison)}`
  );
}

export function obtenirDateLivraisonDetail(value, t, language) {
  if (!value) return t.notProvided;

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat(language === "en" ? "en-US" : "fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function obtenirPoidsLivraisonDetail(livraison, t) {
  const poids =
    livraison?.poids ??
    livraison?.poidsTotal ??
    livraison?.poids_total ??
    livraison?.weight;

  if (poids === undefined || poids === null || poids === "") {
    return t.notProvided;
  }

  return `${poids} kg`;
}

export function obtenirVehiculeLivraisonDetail(livraison, t) {
  return (
    livraison?.typeVehicule ||
    livraison?.type_vehicule ||
    livraison?.vehicule ||
    t.notProvided
  );
}

export function obtenirStatutLivraisonDetail(livraison, t) {
  const statut = normaliserTexteLivraisonDetail(livraison?.statut);

  if (
    statut === "en_attente" ||
    statut === "en attente" ||
    statut === "attente" ||
    statut === "pending"
  ) {
    return {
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
      label: t.statusProgress,
      color: "#2563EB",
      bg: "#DBEAFE",
      icon: "truck-fast-outline",
    };
  }

  if (statut === "livre" || statut === "livree" || statut === "delivered") {
    return {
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
      label: t.statusCancelled,
      color: "#DC2626",
      bg: "#FEE2E2",
      icon: "close-circle-outline",
    };
  }

  return {
    label: t.statusUnknown,
    color: "#64748B",
    bg: "#E2E8F0",
    icon: "help-circle-outline",
  };
}

export function obtenirPrioriteLivraisonDetail(livraison, t) {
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