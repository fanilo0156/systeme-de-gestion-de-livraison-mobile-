export function normaliserTexte(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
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

export function obtenirNomLivraison(livraison, t) {
  return (
    livraison?.nomLivraison ||
    livraison?.nom_livraison ||
    livraison?.nom ||
    t.delivery
  );
}

export function obtenirDestination(livraison, t) {
  return livraison?.destination || t.notProvided;
}

export function obtenirDescription(livraison, t) {
  return livraison?.description || t.noDescription;
}

export function obtenirVehicule(livraison, t) {
  return (
    livraison?.typeVehicule ||
    livraison?.type_vehicule ||
    livraison?.vehicule ||
    t.notProvided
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

export function obtenirDateLivraison(livraison) {
  return (
    livraison?.dateHeureLivraison ||
    livraison?.date_heure_livraison ||
    livraison?.dateLivraison ||
    livraison?.date_livraison ||
    ""
  );
}

export function obtenirCreatedAt(livraison) {
  return livraison?.createdAt || livraison?.created_at || livraison?.dateCreation || "";
}

export function obtenirUpdatedAt(livraison) {
  return livraison?.updatedAt || livraison?.updated_at || livraison?.dateMaj || "";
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

export function obtenirLivreur(livraison, t) {
  const livreur = livraison?.livreur || livraison?.driver || livraison?.utilisateur;

  if (livreur) {
    const nom = [livreur.nom, livreur.prenom].filter(Boolean).join(" ");
    return nom || livreur.email || t.unknownDriver;
  }

  const nomDirect = [
    livraison?.nomLivreur,
    livraison?.prenomLivreur,
    livraison?.nom_livreur,
    livraison?.prenom_livreur,
  ]
    .filter(Boolean)
    .join(" ");

  return nomDirect || t.unknownDriver;
}

export function obtenirTelephoneLivreur(livraison) {
  return (
    livraison?.telephoneLivreur ||
    livraison?.telephone_livreur ||
    livraison?.livreur?.telephone ||
    livraison?.driver?.telephone ||
    ""
  );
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

export function obtenirStatut(livraison, t) {
  const statut = normaliserTexte(livraison?.statut);

  if (statut.includes("attente")) {
    return {
      label: t.waiting,
      color: "#D97706",
      bg: "#FEF3C7",
      icon: "clock-time-four-outline",
      isDone: false,
    };
  }

  if (statut.includes("cours")) {
    return {
      label: t.inProgress,
      color: "#2563EB",
      bg: "#DBEAFE",
      icon: "truck-delivery-outline",
      isDone: false,
    };
  }

  if (statut.includes("livre") || statut.includes("termine")) {
    return {
      label: t.delivered,
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "check-circle-outline",
      isDone: true,
    };
  }

  return {
    label: livraison?.statut || t.notProvided,
    color: "#64748B",
    bg: "#F1F5F9",
    icon: "information-outline",
    isDone: false,
  };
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

export function extraireProduits(livraison, t) {
  const produitsDetails =
    livraison?.produitsDetails ||
    livraison?.produits_details ||
    livraison?.listeProduits ||
    livraison?.items;

  if (Array.isArray(produitsDetails)) {
    return produitsDetails.map((item, index) => ({
      id: item.id || item.idProduit || index,
      nom:
        item.nom ||
        item.nomProduit ||
        item.produit ||
        `${t.product} ${index + 1}`,
      quantite: item.quantite ?? item.quantity ?? "—",
      poids:
        item.poids !== null && item.poids !== undefined && item.poids !== ""
          ? `${item.poids} kg`
          : "—",
      total:
        item.total !== null && item.total !== undefined && item.total !== ""
          ? `${item.total} kg`
          : "—",
    }));
  }

  if (typeof produitsDetails === "string" && produitsDetails.trim()) {
    return produitsDetails
      .split(";;")
      .map((ligne, index) => {
        const [nom, quantite, poids, total] = ligne.split("|");

        return {
          id: `produit-detail-${index}`,
          nom: nom?.trim() || t.notProvided,
          quantite: quantite?.trim() || "—",
          poids:
            poids && Number(poids) > 0
              ? `${Number(poids).toFixed(2)} kg`
              : "—",
          total:
            total && Number(total) > 0
              ? `${Number(total).toFixed(2)} kg`
              : "—",
        };
      })
      .filter((item) => item.nom);
  }

  const produits = livraison?.produits;

  if (typeof produits === "string" && produits.trim()) {
    return produits
      .split(",")
      .map((ligne, index) => {
        const texte = ligne.trim();
        const match = texte.match(/(.+?)\s*x\s*([0-9]+(?:[.,][0-9]+)?)/i);

        if (match) {
          return {
            id: `produit-${index}`,
            nom: match[1].trim(),
            quantite: match[2].trim(),
            poids: "—",
            total: "—",
          };
        }

        return {
          id: `produit-${index}`,
          nom: texte,
          quantite: "—",
          poids: "—",
          total: "—",
        };
      })
      .filter((item) => item.nom);
  }

  return [
    {
      id: "produit-empty",
      nom: t.notProvided,
      quantite: "—",
      poids: "—",
      total: "—",
    },
  ];
}