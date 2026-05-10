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

export function useLivreurGlobalNotifications() {
  const [knownIds, setKnownIds] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [visible, setVisible] = useState(false);

  const unreadCount = useMemo(() => {
    return notifications.filter((item) => !item.read).length;
  }, [notifications]);

  const chargerStorage = useCallback(async () => {
    const savedKnownIds = await lireJson(STORAGE_KEYS.knownIds, []);
    const savedNotifications = await lireJson(STORAGE_KEYS.notifications, []);

    setKnownIds(Array.isArray(savedKnownIds) ? savedKnownIds : []);
    setNotifications(
      trierNotifications(
        Array.isArray(savedNotifications) ? savedNotifications : []
      )
    );
  }, []);

  const verifierNouvellesLivraisons = useCallback(async () => {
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

        setKnownIds(idsUniquesActuels);
        return;
      }

      const idsConnus = knownIds.map(String);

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
        ...notifications,
      ]);

      const knownIdsMaj = Array.from(new Set([...knownIds, ...nouveauxIds]));

      setNotifications(notificationsMaj);
      setKnownIds(knownIdsMaj);

      await ecrireJson(STORAGE_KEYS.notifications, notificationsMaj);
      await ecrireJson(STORAGE_KEYS.knownIds, knownIdsMaj);
    } catch {
      // Tsy asiana erreur visible eto mba tsy hanelingelina page livreur.
    }
  }, [knownIds, notifications]);

  const marquerToutCommeLu = useCallback(async () => {
    const notificationsLues = notifications.map((item) => ({
      ...item,
      read: true,
    }));

    setNotifications(notificationsLues);
    await ecrireJson(STORAGE_KEYS.notifications, notificationsLues);
  }, [notifications]);

  const ouvrirNotifications = useCallback(async () => {
    setVisible(true);
    await marquerToutCommeLu();
  }, [marquerToutCommeLu]);

  const fermerNotifications = useCallback(() => {
    setVisible(false);
  }, []);

  const viderNotifications = useCallback(async () => {
    setNotifications([]);
    await ecrireJson(STORAGE_KEYS.notifications, []);
  }, []);

  useEffect(() => {
    chargerStorage();
  }, [chargerStorage]);

  useEffect(() => {
    verifierNouvellesLivraisons();

    const interval = setInterval(() => {
      verifierNouvellesLivraisons();
    }, 30000);

    return () => clearInterval(interval);
  }, [verifierNouvellesLivraisons]);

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