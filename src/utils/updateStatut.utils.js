export function normaliserTexteStatut(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function normaliserStatutPourBackend(value) {
  const statut = normaliserTexteStatut(value);

  if (
    statut === "en_attente" ||
    statut === "en attente" ||
    statut === "attente" ||
    statut === "pending"
  ) {
    return "en_attente";
  }

  if (
    statut === "en_cours" ||
    statut === "en cours" ||
    statut === "encours" ||
    statut === "progress" ||
    statut === "in progress"
  ) {
    return "en_cours";
  }

  if (
    statut === "livre" ||
    statut === "livree" ||
    statut === "livré" ||
    statut === "livrée" ||
    statut === "delivered"
  ) {
    return "livre";
  }

  if (
    statut === "annule" ||
    statut === "annulee" ||
    statut === "annulé" ||
    statut === "annulée" ||
    statut === "cancelled" ||
    statut === "canceled"
  ) {
    return "annule";
  }

  return value;
}

export function obtenirIdLivraisonUpdate(route) {
  return (
    route?.params?.idLivraison ||
    route?.params?.idlivraison ||
    route?.params?.id ||
    ""
  );
}

export function obtenirStatutActuel(livraison) {
  return normaliserStatutPourBackend(livraison?.statut || "");
}

export function statutIdentique(statutA, statutB) {
  return (
    normaliserStatutPourBackend(statutA) === normaliserStatutPourBackend(statutB)
  );
}

export function estStatutTermine(value) {
  const statut = normaliserStatutPourBackend(value);

  return statut === "livre" || statut === "annule";
}

export function getUpdateStatusOptions(t) {
  return [
    {
      key: "en_attente",
      value: "en_attente",
      label: t?.waiting || "En attente",
      description: t?.waitingDescription || "La livraison est en attente.",
      icon: "clock-outline",
      color: "#D97706",
      bg: "#FEF3C7",
    },
    {
      key: "en_cours",
      value: "en_cours",
      label: t?.inProgress || "En cours",
      description: t?.inProgressDescription || "La livraison est en cours.",
      icon: "truck-fast-outline",
      color: "#2563EB",
      bg: "#DBEAFE",
    },
    {
      key: "livre",
      value: "livre",
      label: t?.delivered || "Livré",
      description: t?.deliveredDescription || "La livraison est terminée.",
      icon: "check-circle-outline",
      color: "#16A34A",
      bg: "#DCFCE7",
    },
  ];
}