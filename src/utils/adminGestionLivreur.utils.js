export function extraireListe(payload, keys = []) {
  if (Array.isArray(payload)) return payload;

  for (const key of keys) {
    if (Array.isArray(payload?.[key])) {
      return payload[key];
    }
  }

  return (
    payload?.livreurs ||
    payload?.users ||
    payload?.utilisateurs ||
    payload?.livraisons ||
    payload?.data ||
    payload?.result ||
    payload?.results ||
    []
  );
}

export function normaliserTexteGestionLivreur(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function obtenirIdLivreur(livreur) {
  return (
    livreur?.idutilisateur ??
    livreur?.idUtilisateur ??
    livreur?.id_livreur ??
    livreur?.idLivreur ??
    livreur?.id ??
    ""
  );
}

export function normaliserDisponibilite(value) {
  if (value === true || value === 1 || value === "1") return true;
  if (value === false || value === 0 || value === "0") return false;

  const texte = normaliserTexteGestionLivreur(value);

  if (texte === "true" || texte === "disponible" || texte === "available") {
    return true;
  }

  if (
    texte === "false" ||
    texte === "indisponible" ||
    texte === "unavailable"
  ) {
    return false;
  }

  return null;
}

export function normaliserLivreur(item) {
  const disponible = normaliserDisponibilite(item?.disponible ?? item?.available);

  return {
    id: obtenirIdLivreur(item),
    nom: item?.nom ?? item?.name ?? "",
    prenom: item?.prenom ?? item?.firstName ?? "",
    email: item?.email ?? "",
    role: item?.role ?? "livreur",
    disponible,
    raw: item,
  };
}

export function obtenirNomCompletLivreur(livreur, t) {
  const fullName = `${livreur?.nom || ""} ${livreur?.prenom || ""}`.trim();

  return fullName || livreur?.email || `${t.livreur} #${livreur?.id || ""}`;
}

export function obtenirStatutLivreur(disponible, t) {
  if (disponible === true) {
    return {
      key: "available",
      label: t.available,
      color: "#047857",
      bg: "#DCFCE7",
      icon: "check-circle-outline",
    };
  }

  if (disponible === false) {
    return {
      key: "unavailable",
      label: t.unavailable,
      color: "#B91C1C",
      bg: "#FEE2E2",
      icon: "close-circle-outline",
    };
  }

  return {
    key: "unknown",
    label: t.unknown,
    color: "#64748B",
    bg: "#E2E8F0",
    icon: "help-circle-outline",
  };
}

export function filtrerEtTrierLivreurs(livreurs, recherche, t) {
  const keyword = normaliserTexteGestionLivreur(recherche);

  return livreurs
    .filter((livreur) => {
      const role = normaliserTexteGestionLivreur(livreur.role);
      const isLivreur = role === "livreur" || role === "driver";

      if (!isLivreur) return false;
      if (!keyword) return true;

      const searchable = normaliserTexteGestionLivreur(
        [
          livreur.id,
          livreur.nom,
          livreur.prenom,
          livreur.email,
          livreur.role,
          obtenirStatutLivreur(livreur.disponible, t).label,
        ].join(" ")
      );

      return searchable.includes(keyword);
    })
    .sort((a, b) =>
      obtenirNomCompletLivreur(a, t).localeCompare(obtenirNomCompletLivreur(b, t))
    );
}

export function calculerStatistiquesLivreurs(livreurs) {
  return {
    total: livreurs.length,
    available: livreurs.filter((item) => item.disponible === true).length,
    unavailable: livreurs.filter((item) => item.disponible === false).length,
    unknown: livreurs.filter((item) => item.disponible === null).length,
  };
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

export function obtenirPrioriteLabel(priorite, t) {
  const value = Number(priorite);

  if (value === 5) return t.priority5;
  if (value === 4) return t.priority4;
  if (value === 3) return t.priority3;
  if (value === 2) return t.priority2;
  if (value === 1) return t.priority1;

  return t.notProvided;
}

export function formaterDateSimple(value, language = "fr") {
  if (!value) return "—";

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

export function normaliserLivraisonSansLivreur(item) {
  return {
    id: obtenirIdLivraison(item),
    nomLivraison:
      item?.nomLivraison ||
      item?.nom_livraison ||
      item?.reference ||
      item?.ref ||
      "",
    destination: item?.destination || "",
    datePrevueLivraison:
      item?.datePrevueLivraison ||
      item?.date_prevue_livraison ||
      item?.dateCreation ||
      item?.date_creation ||
      "",
    priorite: item?.priorite ?? "",
    typeVehicule: item?.typeVehicule || item?.type_vehicule || item?.vehicule || "",
    raw: item,
  };
}