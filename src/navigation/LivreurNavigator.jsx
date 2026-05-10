import { useCallback, useRef } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AppHeader from "../components/layout/AppHeader";
import BottomTabs from "../components/layout/BottomTabs";
import LivreurGlobalNotificationModal from "../components/livreur/LivreurGlobalNotificationModal";

import LivreurDashboardScreen from "../screens/livreur/LivreurDashboardScreen";
import MesLivraisonsScreen from "../screens/livreur/MesLivraisonsScreen";
import LivreurHistoriqueScreen from "../screens/livreur/LivreurHistoriqueScreen";
import ProfilScreen from "../screens/livreur/ProfilScreen";
import LivreurLivraisonDetailScreen from "../screens/livreur/LivreurLivraisonDetailScreen";
import UpdateStatutScreen from "../screens/livreur/UpdateStatutScreen";

import { useLanguage } from "../hooks/useLanguage";
import { useTheme } from "../hooks/useTheme";
import { useLivreurGlobalNotifications } from "../hooks/useLivreurGlobalNotifications";

import livreurTranslations from "../i18n/livreur.translations";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const ROUTES = {
  tabs: "LivreurTabs",
  dashboard: "LivreurDashboard",
  mesLivraisons: "MesLivraisons",
  historique: "LivreurHistorique",
  profil: "Profil",
  detail: "LivreurLivraisonDetail",
  updateStatut: "UpdateStatut",
};

function renderLivreurHeader({
  headerProps,
  notificationCount,
  onNotificationPress,
}) {
  const { navigation, options } = headerProps;

  return (
    <AppHeader
      navigation={navigation}
      title={options?.title || ""}
      subtitle={options?.headerSubtitle || ""}
      showBack={Boolean(options?.showBack)}
      showRefresh={options?.showRefresh !== false}
      onRefresh={options?.onRefresh}
      showNotification={options?.showNotification !== false}
      notificationCount={notificationCount}
      onNotificationPress={onNotificationPress}
    />
  );
}

function LivreurTabs({
  t,
  notificationCount,
  onNotificationPress,
}) {
  return (
    <Tab.Navigator
      initialRouteName={ROUTES.dashboard}
      tabBar={(props) => <BottomTabs {...props} />}
      screenOptions={{
        headerShown: true,
      }}
    >
      <Tab.Screen
        name={ROUTES.dashboard}
        component={LivreurDashboardScreen}
        options={{
          title: t.dashboardTitle || "Dashboard",
          headerSubtitle:
            t.dashboardSubtitle || "Vue rapide de vos livraisons",
          showBack: false,
          showRefresh: true,
          showNotification: true,
          header: (headerProps) =>
            renderLivreurHeader({
              headerProps,
              notificationCount,
              onNotificationPress,
            }),
        }}
      />

      <Tab.Screen
        name={ROUTES.mesLivraisons}
        component={MesLivraisonsScreen}
        options={{
          title: t.myDeliveriesTitle || "Mes livraisons",
          headerSubtitle:
            t.myDeliveriesSubtitle || "Liste des livraisons assignées",
          showBack: false,
          showRefresh: true,
          showNotification: true,
          header: (headerProps) =>
            renderLivreurHeader({
              headerProps,
              notificationCount,
              onNotificationPress,
            }),
        }}
      />

      <Tab.Screen
        name={ROUTES.historique}
        component={LivreurHistoriqueScreen}
        options={{
          title: t.historyTitle || "Historique",
          headerSubtitle:
            t.historySubtitle || "Livraisons terminées",
          showBack: false,
          showRefresh: true,
          showNotification: true,
          header: (headerProps) =>
            renderLivreurHeader({
              headerProps,
              notificationCount,
              onNotificationPress,
            }),
        }}
      />

      <Tab.Screen
        name={ROUTES.profil}
        component={ProfilScreen}
        options={{
          title: t.profileTitle || "Profil",
          headerSubtitle:
            t.profileSubtitle || "Votre compte livreur",
          showBack: false,
          showRefresh: false,
          showNotification: true,
          header: (headerProps) =>
            renderLivreurHeader({
              headerProps,
              notificationCount,
              onNotificationPress,
            }),
        }}
      />
    </Tab.Navigator>
  );
}

function LivreurNavigator() {
  const rootNavigationRef = useRef(null);

  const { language } = useLanguage();
  const { isDark } = useTheme();

  const t = livreurTranslations[language] || livreurTranslations.fr;

  const {
    visible,
    notifications,
    unreadCount,
    ouvrirNotifications,
    fermerNotifications,
    viderNotifications,
  } = useLivreurGlobalNotifications(true);

  const allerVersMesLivraisons = useCallback(() => {
    if (!rootNavigationRef.current) return;

    rootNavigationRef.current.navigate(ROUTES.tabs, {
      screen: ROUTES.mesLivraisons,
    });
  }, []);

  const handlePressNotificationItem = useCallback(() => {
    fermerNotifications();
    allerVersMesLivraisons();
  }, [fermerNotifications, allerVersMesLivraisons]);

  return (
    <>
      <Stack.Navigator
        initialRouteName={ROUTES.tabs}
        screenOptions={{
          headerShown: true,
        }}
      >
        <Stack.Screen
          name={ROUTES.tabs}
          options={{
            headerShown: false,
          }}
        >
          {(props) => {
            rootNavigationRef.current = props.navigation;

            return (
              <LivreurTabs
                {...props}
                t={t}
                notificationCount={unreadCount}
                onNotificationPress={ouvrirNotifications}
              />
            );
          }}
        </Stack.Screen>

        <Stack.Screen
          name={ROUTES.detail}
          component={LivreurLivraisonDetailScreen}
          options={{
            title: t.detailTitle || "Détail livraison",
            headerSubtitle:
              t.detailSubtitle || "Informations de la livraison",
            showBack: true,
            showRefresh: true,
            showNotification: true,
            header: (headerProps) =>
              renderLivreurHeader({
                headerProps,
                notificationCount: unreadCount,
                onNotificationPress: ouvrirNotifications,
              }),
          }}
        />

        <Stack.Screen
          name={ROUTES.updateStatut}
          component={UpdateStatutScreen}
          options={{
            title: t.updateTitle || "Update statut",
            headerSubtitle:
              t.updateSubtitle || "Modifier le statut de la livraison",
            showBack: true,
            showRefresh: true,
            showNotification: true,
            header: (headerProps) =>
              renderLivreurHeader({
                headerProps,
                notificationCount: unreadCount,
                onNotificationPress: ouvrirNotifications,
              }),
          }}
        />
      </Stack.Navigator>

      <LivreurGlobalNotificationModal
        visible={visible}
        notifications={notifications}
        onClose={fermerNotifications}
        onClear={viderNotifications}
        onPressNotification={handlePressNotificationItem}
        isDark={isDark}
      />
    </>
  );
}

export default LivreurNavigator;