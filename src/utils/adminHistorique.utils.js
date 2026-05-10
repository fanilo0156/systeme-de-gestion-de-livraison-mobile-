export function extraireListeHistorique(payload) {
  if (Array.isArray(payload)) return payload;

  return (
    payload?.livraisons ||
    payload?.data ||
    payload?.result ||
    payload?.results ||
    []
  );
}

export function normaliserTexteHistorique(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function obtenirIdLivraisonHistorique(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

export function estLivraisonHistoriqueTerminee(livraison) {
  const statut = normaliserTexteHistorique(livraison?.statut);

  return (
    statut === "livre" ||
    statut === "livree" ||
    statut === "termine" ||
    statut === "terminee" ||
    statut === "terminer" ||
    statut === "delivered" ||
    statut === "completed"
  );
}

export function obtenirReferenceHistorique(livraison) {
  return (
    livraison?.nomLivraison ||
    livraison?.nom_livraison ||
    livraison?.reference ||
    livraison?.ref ||
    `Livraison #${obtenirIdLivraisonHistorique(livraison)}`
  );
}

export function obtenirDateLivraisonHistorique(livraison) {
  return (
    livraison?.dateHeureLivraison ||
    livraison?.date_heure_livraison ||
    livraison?.dateLivraison ||
    livraison?.date_livraison ||
    livraison?.datePrevueLivraison ||
    livraison?.date_prevue_livraison ||
    livraison?.dateCreation ||
    livraison?.date_creation ||
    ""
  );
}

export function obtenirDatePrevueHistorique(livraison) {
  return (
    livraison?.datePrevueLivraison ||
    livraison?.date_prevue_livraison ||
    ""
  );
}

export function obtenirDateCreationHistorique(livraison) {
  return livraison?.dateCreation || livraison?.date_creation || "";
}

export function obtenirLivreurHistorique(livraison) {
  const nom = livraison?.nomLivreur || livraison?.nom_livreur || "";
  const prenom = livraison?.prenomLivreur || livraison?.prenom_livreur || "";
  const fullName = `${nom} ${prenom}`.trim();

  return (
    fullName ||
    livraison?.livreur ||
    livraison?.emailLivreur ||
    livraison?.email_livreur ||
    ""
  );
}

export function obtenirVehiculeHistorique(livraison) {
  return (
    livraison?.typeVehicule ||
    livraison?.type_vehicule ||
    livraison?.vehicule ||
    ""
  );
}

export function normaliserLivraisonHistorique(item) {
  return {
    id: obtenirIdLivraisonHistorique(item),
    nomLivraison: obtenirReferenceHistorique(item),
    destination: item?.destination || "",
    statut: item?.statut || "",
    priorite: item?.priorite ?? "",
    dateLivraison: obtenirDateLivraisonHistorique(item),
    datePrevueLivraison: obtenirDatePrevueHistorique(item),
    dateCreation: obtenirDateCreationHistorique(item),
    livreur: obtenirLivreurHistorique(item),
    typeVehicule: obtenirVehiculeHistorique(item),
    description: item?.description || "",
    raw: item,
  };
}

export function parserDateHistorique(value) {
  if (!value || value === "0000-00-00 00:00:00") return null;

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
}

export function formaterDateHistorique(value, language = "fr") {
  const date = parserDateHistorique(value);

  if (!date) return "—";

  return new Intl.DateTimeFormat(language === "en" ? "en-US" : "fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function estMemeJour(dateA, dateB) {
  return (
    dateA.getFullYear() === dateB.getFullYear() &&
    dateA.getMonth() === dateB.getMonth() &&
    dateA.getDate() === dateB.getDate()
  );
}

export function obtenirDebutSemaine(date) {
  const debut = new Date(date);
  const day = debut.getDay() || 7;

  debut.setHours(0, 0, 0, 0);
  debut.setDate(debut.getDate() - day + 1);

  return debut;
}

export function estDansCetteSemaine(date) {
  const now = new Date();
  const debut = obtenirDebutSemaine(now);
  const fin = new Date(debut);

  fin.setDate(debut.getDate() + 7);

  return date >= debut && date < fin;
}

export function estDansCeMois(date) {
  const now = new Date();

  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth()
  );
}

export function filtrerParPeriode(livraison, filtre) {
  if (filtre === "all") return true;

  const date = parserDateHistorique(livraison.dateLivraison);

  if (!date) return false;

  if (filtre === "today") return estMemeJour(date, new Date());
  if (filtre === "week") return estDansCetteSemaine(date);
  if (filtre === "month") return estDansCeMois(date);

  return true;
}

export function filtrerHistoriqueAdmin(livraisons, recherche, filtre) {
  const keyword = normaliserTexteHistorique(recherche);

  return livraisons
    .filter(estLivraisonHistoriqueTerminee)
    .filter((livraison) => filtrerParPeriode(livraison, filtre))
    .filter((livraison) => {
      if (!keyword) return true;

      const searchable = normaliserTexteHistorique(
        [
          livraison.id,
          livraison.nomLivraison,
          livraison.destination,
          livraison.statut,
          livraison.priorite,
          livraison.livreur,
          livraison.typeVehicule,
          livraison.description,
        ].join(" ")
      );

      return searchable.includes(keyword);
    })
    .sort((a, b) => {
      const dateA = parserDateHistorique(a.dateLivraison)?.getTime() || 0;
      const dateB = parserDateHistorique(b.dateLivraison)?.getTime() || 0;

      return dateB - dateA;
    });
}

export function calculerStatistiquesHistorique(livraisons, t, language) {
  const terminees = livraisons
    .filter(estLivraisonHistoriqueTerminee)
    .sort((a, b) => {
      const dateA = parserDateHistorique(a.dateLivraison)?.getTime() || 0;
      const dateB = parserDateHistorique(b.dateLivraison)?.getTime() || 0;

      return dateB - dateA;
    });

  const today = terminees.filter((livraison) =>
    filtrerParPeriode(livraison, "today")
  );

  const week = terminees.filter((livraison) =>
    filtrerParPeriode(livraison, "week")
  );

  const month = terminees.filter((livraison) =>
    filtrerParPeriode(livraison, "month")
  );

  const derniere = terminees[0] || null;

  return {
    total: terminees.length,
    today: today.length,
    week: week.length,
    month: month.length,
    lastLabel: derniere?.nomLivraison || t.notProvided,
    lastDate: derniere
      ? formaterDateHistorique(derniere.dateLivraison, language)
      : "—",
  };
}

export function obtenirStatutHistorique(livraison, t) {
  const statut = normaliserTexteHistorique(livraison?.statut);

  if (statut === "livre" || statut === "livree" || statut === "delivered") {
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
    statut === "terminer" ||
    statut === "completed"
  ) {
    return {
      key: "completed",
      label: t.statusCompleted,
      color: "#047857",
      bg: "#D1FAE5",
      icon: "check-decagram-outline",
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

export function obtenirPrioriteHistorique(priorite, t) {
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
      icon: "arrow-down-bold-circle-outline",
    };
  }

  if (value === 1) {
    return {
      label: t.priority1,
      color: "#64748B",
      bg: "#E2E8F0",
      icon: "arrow-down-circle-outline",
    };
  }

  return {
    label: t.notProvided,
    color: "#64748B",
    bg: "#E2E8F0",
    icon: "help-circle-outline",
  };
}

export function getHistoriqueFilterOptions(t, statistiques) {
  return [
    {
      key: "all",
      label: t.all,
      count: statistiques.total,
      icon: "format-list-bulleted",
    },
    {
      key: "today",
      label: t.today,
      count: statistiques.today,
      icon: "calendar-today",
    },
    {
      key: "week",
      label: t.week,
      count: statistiques.week,
      icon: "calendar-week",
    },
    {
      key: "month",
      label: t.month,
      count: statistiques.month,
      icon: "calendar-month-outline",
    },
  ];
}