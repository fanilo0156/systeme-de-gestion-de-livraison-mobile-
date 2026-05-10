import { TextInput, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../../styles/adminGestionLivreur.styles";

function AdminLivreurSearch({ recherche, setRecherche, t, isDark }) {
  return (
    <View style={[styles.searchBox, isDark ? styles.searchBoxDark : null]}>
      <MaterialCommunityIcons
        name="magnify"
        size={23}
        color={isDark ? "#CBD5E1" : "#64748B"}
      />

      <TextInput
        value={recherche}
        onChangeText={setRecherche}
        placeholder={t.searchPlaceholder}
        placeholderTextColor="#94A3B8"
        style={[styles.searchInput, isDark ? styles.searchInputDark : null]}
      />
    </View>
  );
}

export default AdminLivreurSearch;