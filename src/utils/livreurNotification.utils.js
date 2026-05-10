export const LIVREUR_NOTIFICATIONS_STORAGE_KEYS = {
  initialized: "livreur_notifications_initialized",
  knownIds: "livreur_notifications_known_ids",
  notifications: "livreur_notifications_items",
};

export function obtenirIdLivraisonNotification(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

export function obtenirNomLivraisonNotification(livraison) {
  return (
    livraison?.nomLivraison ||
    livraison?.nom_livraison ||
    livraison?.nom ||
    livraison?.reference ||
    livraison?.ref ||
    `Livraison #${obtenirIdLivraisonNotification(livraison)}`
  );
}

export function creerNotificationLivraison(livraison) {
  const idLivraison = obtenirIdLivraisonNotification(livraison);

  return {
    id: `livraison-${idLivraison}`,
    idLivraison,
    title: obtenirNomLivraisonNotification(livraison),
    destination: livraison?.destination || "",
    read: false,
    createdAt: new Date().toISOString(),
  };
}

export function trierNotificationsParDate(notifications) {
  return [...notifications].sort((a, b) => {
    const dateA = new Date(a?.createdAt || 0).getTime();
    const dateB = new Date(b?.createdAt || 0).getTime();

    return dateB - dateA;
  });
}