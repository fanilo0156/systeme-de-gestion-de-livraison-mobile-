import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTheme } from "../hooks/useTheme";

import AdminDashboardScreen from "../screens/admin/AdminDashboardScreen";
import AdminLivraisonsScreen from "../screens/admin/AdminLivraisonsScreen";
import AdminCreateLivraisonScreen from "../screens/admin/AdminCreateLivraisonScreen";
import AdminGestionLivreurScreen from "../screens/admin/AdminGestionLivreurScreen";
import AdminHistoriqueScreen from "../screens/admin/AdminHistoriqueScreen";
import AdminLivraisonDetailScreen from "../screens/admin/AdminLivraisonDetailScreen";
import AdminProfileScreen from "../screens/admin/AdminProfileScreen";

import { getAdminTabIconName } from "../utils/adminNavigation.utils";

import {
  adminTabLabelStyle,
  getAdminTabBarStyle,
} from "../styles/adminNavigator.styles";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function AdminTabs() {
  const { isDark } = useTheme();

  return (
    <Tab.Navigator
      initialRouteName="AdminDashboard"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,

        tabBarActiveTintColor: isDark ? "#60A5FA" : "#2563EB",
        tabBarInactiveTintColor: isDark ? "#94A3B8" : "#64748B",

        tabBarStyle: getAdminTabBarStyle(isDark),
        tabBarLabelStyle: adminTabLabelStyle,

        tabBarIcon: ({ color, size, focused }) => (
          <MaterialCommunityIcons
            name={getAdminTabIconName(route.name, focused)}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="AdminDashboard"
        component={AdminDashboardScreen}
        options={{
          title: "Dashboard",
        }}
      />

      <Tab.Screen
        name="AdminLivraisons"
        component={AdminLivraisonsScreen}
        options={{
          title: "Livraisons",
        }}
      />

      <Tab.Screen
        name="AdminCreateLivraison"
        component={AdminCreateLivraisonScreen}
        options={{
          title: "Créer",
        }}
      />

      <Tab.Screen
        name="AdminHistorique"
        component={AdminHistoriqueScreen}
        options={{
          title: "Historique",
        }}
      />

      <Tab.Screen
        name="AdminGestionLivreur"
        component={AdminGestionLivreurScreen}
        options={{
          title: "Livreurs",
        }}
      />
    </Tab.Navigator>
  );
}

function AdminNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="AdminTabs"
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="AdminTabs" component={AdminTabs} />

      <Stack.Screen
        name="AdminLivraisonDetail"
        component={AdminLivraisonDetailScreen}
      />

      <Stack.Screen name="AdminProfile" component={AdminProfileScreen} />
    </Stack.Navigator>
  );
}

export default AdminNavigator;