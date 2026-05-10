import { Text, View } from "react-native";

import styles from "../../../styles/adminLivraisonDetail.styles";

function AdminDetailSection({ title, children, isDark }) {
  return (
    <View style={[styles.section, isDark ? styles.sectionDark : null]}>
      <Text
        style={[
          styles.sectionTitle,
          isDark ? styles.sectionTitleDark : null,
        ]}
      >
        {title}
      </Text>

      {children}
    </View>
  );
}

export default AdminDetailSection;