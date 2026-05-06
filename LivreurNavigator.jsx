import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AppHeader from "../components/layout/AppHeader";
import BottomTabs from "../components/layout/BottomTabs";

import mesLivraisonsTranslations from "../i18n/mesLivraisons.translations";
import LivreurDashboardScreen from "../screens/livreur/LivreurDashboardScreen";
import MesLivraisonsScreen from "../screens/livreur/MesLivraisonsScreen";
import LivreurHistoriqueScreen from "../screens/livreur/LivreurHistoriqueScreen";
import ProfilScreen from "../screens/livreur/ProfilScreen";
import LivreurLivraisonDetailScreen from "../screens/livreur/LivreurLivraisonDetailScreen";
import UpdateStatutScreen from "../screens/livreur/UpdateStatutScreen";

import { useLanguage } from "../hooks/useLanguage";
import livreurTranslations from "../i18n/livreur.translations";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function renderHeader({ navigation, options }) {
  return (
    <AppHeader
      navigation={navigation}
      title={options.title}
      subtitle={options.headerSubtitle}
      showBack={options.showBack}
      showRefresh={options.showRefresh !== false}
      onRefresh={options.onRefresh}
      notificationCount={0}
    />
  );
}

function LivreurTabs() {
  const { language } = useLanguage();

  const t = livreurTranslations[language] || livreurTranslations.fr;
  const mt =
    mesLivraisonsTranslations[language] || mesLivraisonsTranslations.fr;

  return (
    <Tab.Navigator
      initialRouteName="LivreurDashboard"
      tabBar={(props) => <BottomTabs {...props} />}
      screenOptions={{
        header: renderHeader,
      }}
    >
      <Tab.Screen
        name="LivreurDashboard"
        component={LivreurDashboardScreen}
        options={{
          title: t.dashboardTitle,
          headerSubtitle: t.dashboardSubtitle,
          tabBarLabel: t.dashboard,
          showRefresh: true,
        }}
      />

      <Tab.Screen
        name="MesLivraisons"
        component={MesLivraisonsScreen}
        options={{
          title: mt.mesLivraisonsTitle,
          headerSubtitle: mt.mesLivraisonsSubtitle,
          tabBarLabel: mt.mesLivraisons,
          showRefresh: true,
        }}
      />

      <Tab.Screen
        name="LivreurHistorique"
        component={LivreurHistoriqueScreen}
        options={{
          title: t.historiqueTitle,
          headerSubtitle: t.historiqueSubtitle,
          tabBarLabel: t.historique,
          showRefresh: true,
        }}
      />

      <Tab.Screen
        name="Profil"
        component={ProfilScreen}
        options={{
          title: t.profilTitle,
          headerSubtitle: t.profilSubtitle,
          tabBarLabel: t.profil,
          showRefresh: false,
        }}
      />
    </Tab.Navigator>
  );
}

function LivreurNavigator() {
  const { language } = useLanguage();
  const t = livreurTranslations[language] || livreurTranslations.fr;

  return (
    <Stack.Navigator
      initialRouteName="LivreurTabs"
      screenOptions={{
        header: renderHeader,
      }}
    >
      <Stack.Screen
        name="LivreurTabs"
        component={LivreurTabs}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="LivreurLivraisonDetail"
        component={LivreurLivraisonDetailScreen}
        options={{
          title: t.detailTitle,
          headerSubtitle: t.detailSubtitle,
          showBack: true,
          showRefresh: true,
        }}
      />

      <Stack.Screen
        name="UpdateStatut"
        component={UpdateStatutScreen}
        options={{
          title: t.updateTitle,
          headerSubtitle: t.updateSubtitle,
          showBack: true,
          showRefresh: true,
        }}
      />
    </Stack.Navigator>
  );
}

export default LivreurNavigator;