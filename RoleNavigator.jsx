import {
  ActivityIndicator,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useAuth } from "../hooks/useAuth";
import LivreurNavigator from "./LivreurNavigator";
import styles from "../styles/roleNavigator.styles";

const Stack = createNativeStackNavigator();

function AdminPlaceholderScreen() {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.card}>
        <MaterialCommunityIcons
          name="view-dashboard"
          size={46}
          color="#2563EB"
        />

        <Text style={styles.title}>Espace admin</Text>

        <Text style={styles.subtitle}>
          Connexion réussie. Les pages admin mobile seront ajoutées plus tard.
        </Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Utilisateur</Text>
          <Text style={styles.infoValue}>
            {user?.nom || "Admin"} {user?.prenom || ""}
          </Text>

          <Text style={styles.infoLabel}>Rôle</Text>
          <Text style={styles.infoValue}>{user?.role || "admin"}</Text>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <MaterialCommunityIcons name="logout" size={20} color="#FFFFFF" />
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function UnauthorizedRoleScreen() {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.card}>
        <MaterialCommunityIcons name="shield-alert" size={50} color="#DC2626" />

        <Text style={styles.title}>Rôle non autorisé</Text>

        <Text style={styles.subtitle}>
          Ce compte ne possède pas un rôle valide pour l’application mobile.
        </Text>

        <View style={styles.errorBox}>
          <Text style={styles.errorText}>
            Rôle reçu : {user?.role || "non renseigné"}
          </Text>
        </View>

        <TouchableOpacity style={styles.logoutButtonDanger} onPress={logout}>
          <MaterialCommunityIcons name="logout" size={20} color="#FFFFFF" />
          <Text style={styles.logoutText}>Retour à la connexion</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function RoleNavigator() {
  const { isAdmin, isLivreur, loadingSession } = useAuth();

  if (loadingSession) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ActivityIndicator size="large" color="#2563EB" />
      </SafeAreaView>
    );
  }

  if (isLivreur) {
    return <LivreurNavigator />;
  }

  if (isAdmin) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="AdminHome" component={AdminPlaceholderScreen} />
      </Stack.Navigator>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="UnauthorizedRole" component={UnauthorizedRoleScreen} />
    </Stack.Navigator>
  );
}

export default RoleNavigator;