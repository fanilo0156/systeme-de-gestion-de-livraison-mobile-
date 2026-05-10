import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../../styles/adminLivraisonDetail.styles";

function AdminDetailBadge({ label, color, bg, icon }) {
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <MaterialCommunityIcons
        name={icon}
        size={15}
        color={color}
        style={styles.badgeIcon}
      />

      <Text style={[styles.badgeText, { color }]}>{label}</Text>
    </View>
  );
}

export default AdminDetailBadge;