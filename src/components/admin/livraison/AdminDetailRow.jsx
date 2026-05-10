import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../../styles/adminLivraisonDetail.styles";

function AdminDetailRow({ icon, label, value, isDark }) {
  return (
    <View style={[styles.detailRow, isDark ? styles.detailRowDark : null]}>
      <View style={styles.detailIconBox}>
        <MaterialCommunityIcons name={icon} size={20} color="#2563EB" />
      </View>

      <View style={styles.detailContent}>
        <Text
          style={[
            styles.detailLabel,
            isDark ? styles.detailLabelDark : null,
          ]}
        >
          {label}
        </Text>

        <Text
          style={[
            styles.detailValue,
            isDark ? styles.detailValueDark : null,
          ]}
        >
          {value || "—"}
        </Text>
      </View>
    </View>
  );
}

export default AdminDetailRow;