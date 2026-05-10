import { useCallback, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { getMesLivraisonsApi } from "../api/livraison.api";

const STORAGE_KEYS = {
  initialized: "livreur_global_notifications_initialized",
  knownIds: "livreur_global_notifications_known_ids",
  notifications: "livreur_global_notifications_items",
};

function extraireListe(payload) {
  if (Array.isArray(payload)) return payload;

  return payload?.livraisons || payload?.data || payload?.result || [];
}

function obtenirIdLivraison(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

function obtenirNomLivraison(livraison) {
  return (
    livraison?.nomLivraison ||
    livraison?.nom_livraison ||
    livraison?.nom ||
    livraison?.reference ||
    livraison?.ref ||
    `Livraison #${obtenirIdLivraison(livraison)}`
  );
}

function creerNotification(livraison) {
  const idLivraison = obtenirIdLivraison(livraison);

  return {
    id: `livraison-${idLivraison}`,
    idLivraison,
    title: obtenirNomLivraison(livraison),
    destination: livraison?.destination || "",
    read: false,
    createdAt: new Date().toISOString(),
  };
}

function trierNotifications(notifications) {
  return [...notifications].sort((a, b) => {
    const dateA = new Date(a?.createdAt || 0).getTime();
    const dateB = new Date(b?.createdAt || 0).getTime();

    return dateB - dateA;
  });
}

async function lireJson(key, fallback) {
  try {
    const value = await AsyncStorage.getItem(key);

    if (!value) return fallback;

    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

async function ecrireJson(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export function useLivreurGlobalNotifications(enabled = true) {
  const [notifications, setNotifications] = useState([]);
  const [visible, setVisible] = useState(false);

  const unreadCount = useMemo(() => {
    return notifications.filter((item) => !item.read).length;
  }, [notifications]);

  const chargerNotifications = useCallback(async () => {
    if (!enabled) return;

    const savedNotifications = await lireJson(STORAGE_KEYS.notifications, []);

    setNotifications(
      trierNotifications(
        Array.isArray(savedNotifications) ? savedNotifications : []
      )
    );
  }, [enabled]);

  const verifierNouvellesLivraisons = useCallback(async () => {
    if (!enabled) return;

    try {
      const response = await getMesLivraisonsApi();
      const livraisons = extraireListe(response);

      const idsActuels = livraisons
        .map(obtenirIdLivraison)
        .filter(Boolean)
        .map(String);

      const idsUniquesActuels = Array.from(new Set(idsActuels));

      const initialized = await AsyncStorage.getItem(STORAGE_KEYS.initialized);

      if (!initialized) {
        await ecrireJson(STORAGE_KEYS.knownIds, idsUniquesActuels);
        await AsyncStorage.setItem(STORAGE_KEYS.initialized, "1");
        return;
      }

      const knownIds = await lireJson(STORAGE_KEYS.knownIds, []);
      const savedNotifications = await lireJson(
        STORAGE_KEYS.notifications,
        []
      );

      const idsConnus = Array.isArray(knownIds) ? knownIds.map(String) : [];

      const nouveauxIds = idsUniquesActuels.filter(
        (id) => !idsConnus.includes(String(id))
      );

      if (!nouveauxIds.length) return;

      const nouvellesNotifications = livraisons
        .filter((livraison) =>
          nouveauxIds.includes(String(obtenirIdLivraison(livraison)))
        )
        .map(creerNotification);

      const notificationsMaj = trierNotifications([
        ...nouvellesNotifications,
        ...(Array.isArray(savedNotifications) ? savedNotifications : []),
      ]);

      const knownIdsMaj = Array.from(new Set([...idsConnus, ...nouveauxIds]));

      setNotifications(notificationsMaj);

      await ecrireJson(STORAGE_KEYS.notifications, notificationsMaj);
      await ecrireJson(STORAGE_KEYS.knownIds, knownIdsMaj);
    } catch {
      // Tsy aseho ny erreur notification mba tsy hanakorontana ny écran.
    }
  }, [enabled]);

  const marquerToutCommeLu = useCallback(async () => {
    if (!enabled) return;

    const savedNotifications = await lireJson(STORAGE_KEYS.notifications, []);

    const notificationsLues = Array.isArray(savedNotifications)
      ? savedNotifications.map((item) => ({
          ...item,
          read: true,
        }))
      : [];

    setNotifications(notificationsLues);

    await ecrireJson(STORAGE_KEYS.notifications, notificationsLues);
  }, [enabled]);

  const ouvrirNotifications = useCallback(async () => {
    if (!enabled) return;

    setVisible(true);
    await marquerToutCommeLu();
  }, [enabled, marquerToutCommeLu]);

  const fermerNotifications = useCallback(() => {
    setVisible(false);
  }, []);

  const viderNotifications = useCallback(async () => {
    if (!enabled) return;

    setNotifications([]);
    await ecrireJson(STORAGE_KEYS.notifications, []);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return undefined;

    chargerNotifications();
    verifierNouvellesLivraisons();

    const interval = setInterval(() => {
      verifierNouvellesLivraisons();
    }, 30000);

    return () => clearInterval(interval);
  }, [enabled, chargerNotifications, verifierNouvellesLivraisons]);

  return {
    visible,
    notifications,
    unreadCount,

    ouvrirNotifications,
    fermerNotifications,
    viderNotifications,
    verifierNouvellesLivraisons,
  };
}