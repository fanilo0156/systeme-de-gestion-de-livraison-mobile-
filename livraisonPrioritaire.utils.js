export function extraireLivraisonPrioritaire(payload) {
  if (!payload) return null;

  if (Array.isArray(payload)) {
    return payload[0] || null;
  }

  if (Array.isArray(payload.data)) {
    return payload.data[0] || null;
  }

  if (payload.data && typeof payload.data === "object") {
    return payload.data;
  }

  if (payload.livraison && typeof payload.livraison === "object") {
    return payload.livraison;
  }

  if (
    payload.livraisonPrioritaire &&
    typeof payload.livraisonPrioritaire === "object"
  ) {
    return payload.livraisonPrioritaire;
  }

  if (payload.nextLivraison && typeof payload.nextLivraison === "object") {
    return payload.nextLivraison;
  }

  if (payload.next && typeof payload.next === "object") {
    return payload.next;
  }

  if (payload.result && typeof payload.result === "object") {
    return payload.result;
  }

  return null;
}

export function obtenirIdLivraisonPrioritaire(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

export function obtenirNomLivraisonPrioritaire(livraison) {
  return (
    livraison?.nomLivraison ||
    livraison?.nom_livraison ||
    livraison?.nom ||
    livraison?.reference ||
    livraison?.ref ||
    `Livraison #${obtenirIdLivraisonPrioritaire(livraison)}`
  );
}

export function obtenirScorePriorite(livraison) {
  return (
    livraison?.scorePriorite ??
    livraison?.score_priorite ??
    livraison?.score ??
    livraison?.priorityScore ??
    livraison?.priority_score ??
    ""
  );
}

export function obtenirPoidsTotal(livraison) {
  return (
    livraison?.poidsTotal ??
    livraison?.poids_total ??
    livraison?.totalPoids ??
    livraison?.total_poids ??
    livraison?.poids ??
    ""
  );
}

export function obtenirVehiculeAutomatique(livraison) {
  return (
    livraison?.vehiculeAutomatique ||
    livraison?.vehicule_automatique ||
    livraison?.vehicleAuto ||
    livraison?.vehicle_auto ||
    livraison?.typeVehicule ||
    livraison?.type_vehicule ||
    livraison?.vehicule ||
    ""
  );
}

export function obtenirDatePrevuePrioritaire(livraison) {
  return (
    livraison?.datePrevueLivraison ||
    livraison?.date_prevue_livraison ||
    livraison?.datePrevue ||
    livraison?.date_prevue ||
    ""
  );
}

export function normaliserLivraisonPrioritaire(item) {
  if (!item) return null;

  return {
    id: obtenirIdLivraisonPrioritaire(item),
    nomLivraison: obtenirNomLivraisonPrioritaire(item),
    destination: item?.destination || "",
    statut: item?.statut || "",
    priorite: item?.priorite ?? "",
    scorePriorite: obtenirScorePriorite(item),
    poidsTotal: obtenirPoidsTotal(item),
    vehiculeAutomatique: obtenirVehiculeAutomatique(item),
    datePrevueLivraison: obtenirDatePrevuePrioritaire(item),
    raw: item,
  };
}

export function normaliserTextePrioritaire(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function formaterValeurPrioritaire(value, suffix = "") {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  return suffix ? `${value} ${suffix}` : String(value);
}

export function formaterDatePrioritaire(value, language = "fr") {
  if (!value || value === "0000-00-00 00:00:00") return "—";

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  const locale = language === "en" ? "en-US" : "fr-FR";

  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function obtenirStatutMetaPrioritaire(statut, t) {
  const value = normaliserTextePrioritaire(statut);

  if (value === "en_attente" || value === "en attente" || value === "attente") {
    return {
      label: t.statusWaiting,
      color: "#D97706",
      bg: "#FEF3C7",
      icon: "clock-outline",
    };
  }

  if (value === "en_cours" || value === "en cours" || value === "encours") {
    return {
      label: t.statusInProgress,
      color: "#2563EB",
      bg: "#DBEAFE",
      icon: "truck-fast-outline",
    };
  }

  if (value === "livre" || value === "livree" || value === "livré") {
    return {
      label: t.statusDelivered,
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "check-circle-outline",
    };
  }

  return {
    label: statut || t.notProvided,
    color: "#64748B",
    bg: "#E2E8F0",
    icon: "help-circle-outline",
  };
}

export function obtenirPrioriteMetaPrioritaire(priorite, t) {
  const value = Number(priorite);

  if (value === 5) {
    return {
      label: t.priority5,
      color: "#DC2626",
      bg: "#FEE2E2",
      icon: "alert-octagon-outline",
    };
  }

  if (value === 4) {
    return {
      label: t.priority4,
      color: "#EA580C",
      bg: "#FFEDD5",
      icon: "alert-circle-outline",
    };
  }

  if (value === 3) {
    return {
      label: t.priority3,
      color: "#2563EB",
      bg: "#DBEAFE",
      icon: "minus-circle-outline",
    };
  }

  if (value === 2) {
    return {
      label: t.priority2,
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "arrow-down-circle-outline",
    };
  }

  if (value === 1) {
    return {
      label: t.priority1,
      color: "#64748B",
      bg: "#E2E8F0",
      icon: "arrow-down-bold-circle-outline",
    };
  }

  return {
    label: t.notProvided,
    color: "#64748B",
    bg: "#E2E8F0",
    icon: "help-circle-outline",
  };
}