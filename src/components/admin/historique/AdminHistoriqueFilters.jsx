import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { getHistoriqueFilterOptions } from "../../../utils/adminHistorique.utils";

import styles from "../../../styles/adminHistorique.styles";

function AdminHistoriqueFilters({
  filtre,
  setFiltre,
  statistiques,
  t,
  isDark,
}) {
  const options = getHistoriqueFilterOptions(t, statistiques);

  return (
    <View style={styles.filtersContainer}>
      <Text style={[styles.filtersTitle, isDark ? styles.filtersTitleDark : null]}>
        {t.filtersTitle}
      </Text>

      <View style={styles.filtersRow}>
        {options.map((item) => {
          const active = filtre === item.key;

          return (
            <TouchableOpacity
              key={item.key}
              activeOpacity={0.82}
              style={[
                styles.filterButton,
                isDark ? styles.filterButtonDark : null,
                active ? styles.filterButtonActive : null,
              ]}
              onPress={() => setFiltre(item.key)}
            >
              <MaterialCommunityIcons
                name={item.icon}
                size={17}
                color={active ? "#FFFFFF" : isDark ? "#CBD5E1" : "#64748B"}
              />

              <Text
                style={[
                  styles.filterText,
                  isDark ? styles.filterTextDark : null,
                  active ? styles.filterTextActive : null,
                ]}
                numberOfLines={1}
              >
                {item.label}
              </Text>

              <View
                style={[
                  styles.filterCount,
                  active ? styles.filterCountActive : null,
                ]}
              >
                <Text
                  style={[
                    styles.filterCountText,
                    active ? styles.filterCountTextActive : null,
                  ]}
                >
                  {item.count}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default AdminHistoriqueFilters;