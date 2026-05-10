import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTheme } from "../../hooks/useTheme";
import { adminNavigatorStyles as styles } from "../../styles/adminNavigator.styles";

function AdminPlaceholderScreen({ title, subtitle }) {
  const { isDark } = useTheme();

  return (
    <View style={[styles.placeholderPage, isDark ? styles.placeholderPageDark : null]}>
      <View style={[styles.placeholderCard, isDark ? styles.placeholderCardDark : null]}>
        <MaterialCommunityIcons
          name="tools"
          size={46}
          color="#2563EB"
          style={styles.placeholderIcon}
        />

        <Text
          style={[
            styles.placeholderTitle,
            isDark ? styles.placeholderTitleDark : null,
          ]}
        >
          {title}
        </Text>

        <Text
          style={[
            styles.placeholderSubtitle,
            isDark ? styles.placeholderSubtitleDark : null,
          ]}
        >
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

export function AdminLivraisonsPlaceholder() {
  return (
    <AdminPlaceholderScreen
      title="Livraisons"
      subtitle="Cette page sera créée dans la Carte 33."
    />
  );
}

export function AdminCreateLivraisonPlaceholder() {
  return (
    <AdminPlaceholderScreen
      title="Créer une livraison"
      subtitle="Cette page sera créée dans la Carte 34."
    />
  );
}

export function AdminHistoriquePlaceholder() {
  return (
    <AdminPlaceholderScreen
      title="Historique"
      subtitle="Cette page sera créée dans la Carte 36."
    />
  );
}

export function AdminGestionLivreurPlaceholder() {
  return (
    <AdminPlaceholderScreen
      title="Gestion Livreurs"
      subtitle="Cette page sera créée dans la Carte 35."
    />
  );
}

export function AdminLivraisonDetailPlaceholder() {
  return (
    <AdminPlaceholderScreen
      title="Détail livraison"
      subtitle="Cette page interne sera créée après la liste des livraisons."
    />
  );
}