export function normaliserTexte(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function extraireListe(payload) {
  if (Array.isArray(payload)) return payload;

  return payload?.livraisons || payload?.data || payload?.result || [];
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

export function obtenirReference(livraison, t) {
  return (
    livraison?.nomLivraison ||
    livraison?.nom_livraison ||
    livraison?.reference ||
    livraison?.ref ||
    `${t.delivery} #${obtenirId(livraison) || ""}`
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

export function obtenirProduits(livraison, t) {
  return livraison?.produits || livraison?.produitsDetails || t.productsMissing;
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

export function obtenirPoidsNumber(livraison) {
  const poids =
    livraison?.poids ??
    livraison?.poidsTotal ??
    livraison?.poids_total ??
    livraison?.weight ??
    0;

  const nombre = Number(poids);

  return Number.isNaN(nombre) ? 0 : nombre;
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

export function obtenirDateLivraison(livraison) {
  return (
    livraison?.dateHeureLivraison ||
    livraison?.date_heure_livraison ||
    livraison?.dateLivraison ||
    livraison?.date_livraison ||
    livraison?.updatedAt ||
    livraison?.updated_at ||
    livraison?.datePrevueLivraison ||
    ""
  );
}

export function obtenirDatePourTri(livraison) {
  const value = obtenirDateLivraison(livraison) || obtenirDatePrevue(livraison);
  const date = new Date(String(value).replace(" ", "T"));
  const time = date.getTime();

  return Number.isNaN(time) ? 0 : time;
}

export function formaterDate(value, t, withTime = false) {
  if (!value) return "—";

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  const options = withTime
    ? {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    : {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      };

  return new Intl.DateTimeFormat("fr-FR", options).format(date);
}

export function estLivreeOuTerminee(livraison) {
  const statut = normaliserTexte(livraison?.statut);

  return (
    statut === "livre" ||
    statut === "livree" ||
    statut === "livré" ||
    statut === "livrée" ||
    statut === "termine" ||
    statut === "terminee" ||
    statut === "terminé" ||
    statut === "terminée" ||
    statut === "delivered" ||
    statut === "completed"
  );
}

export function obtenirStatut(livraison, t) {
  const statut = normaliserTexte(livraison?.statut);

  if (
    statut.includes("livre") ||
    statut.includes("livré") ||
    statut.includes("livree") ||
    statut.includes("livrée") ||
    statut === "delivered"
  ) {
    return {
      label: t.delivered,
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "check-circle-outline",
    };
  }

  return {
    label: t.completed,
    color: "#16A34A",
    bg: "#DCFCE7",
    icon: "check-circle-outline",
  };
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
      color: "#EA580C",
      bg: "#FFEDD5",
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

export function correspondRecherche(livraison, recherche) {
  const q = normaliserTexte(recherche);

  if (!q) return true;

  const contenu = normaliserTexte(
    [
      livraison?.nomLivraison,
      livraison?.nom_livraison,
      livraison?.reference,
      livraison?.destination,
      livraison?.produits,
      livraison?.produitsDetails,
      livraison?.description,
      livraison?.statut,
      livraison?.typeVehicule,
      livraison?.type_vehicule,
    ].join(" ")
  );

  return contenu.includes(q);
}

export function estDansSemaineCourante(livraison) {
  const time = obtenirDatePourTri(livraison);
  if (!time) return false;

  const date = new Date(time);
  const now = new Date();

  const start = new Date(now);
  const day = start.getDay() || 7;
  start.setDate(start.getDate() - day + 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(start.getDate() + 7);

  return date >= start && date < end;
}

export function estDansMoisCourant(livraison) {
  const time = obtenirDatePourTri(livraison);
  if (!time) return false;

  const date = new Date(time);
  const now = new Date();

  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth()
  );
}

export function dateValide(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(date || "").trim());
}

export function calculerStatistiques(livraisons) {
  const liste = Array.isArray(livraisons) ? livraisons : [];

  const totalPoids = liste.reduce((sum, item) => {
    return sum + obtenirPoidsNumber(item);
  }, 0);

  const derniere = [...liste].sort((a, b) => {
    return obtenirDatePourTri(b) - obtenirDatePourTri(a);
  })[0];

  return {
    totalTerminees: liste.length,
    totalPoidsLivre: totalPoids,
    derniereLivraison: derniere || null,
  };
}