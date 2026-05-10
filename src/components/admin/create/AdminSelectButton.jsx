import { Text, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../../styles/adminCreateLivraison.styles";

function AdminSelectButton({ value, placeholder, onPress, isDark }) {
  const empty = !value;

  return (
    <TouchableOpacity
      activeOpacity={0.84}
      style={[styles.selectButton, isDark ? styles.selectButtonDark : null]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.selectText,
          isDark ? styles.selectTextDark : null,
          empty ? styles.selectPlaceholder : null,
        ]}
        numberOfLines={1}
      >
        {value || placeholder}
      </Text>

      <MaterialCommunityIcons
        name="chevron-down"
        size={23}
        color={isDark ? "#CBD5E1" : "#64748B"}
      />
    </TouchableOpacity>
  );
}

export default AdminSelectButton;