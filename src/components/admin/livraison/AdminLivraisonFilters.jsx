import { ScrollView, Text, TouchableOpacity, View } from "react-native";

import { ADMIN_LIVRAISON_FILTERS } from "../../../utils/adminLivraisons.utils";
import styles from "../../../styles/adminLivraisons.styles";

function getLabel(filter, t) {
  if (filter === "all") return t.all;
  if (filter === "pending") return t.pending;
  if (filter === "inProgress") return t.inProgress;
  if (filter === "delivered") return t.delivered;
  if (filter === "urgent") return t.urgent;

  return filter;
}

function AdminLivraisonFilters({ filtre, setFiltre, compteurs, t, isDark }) {
  return (
    <View style={styles.filtersContainer}>
      <Text style={[styles.filtersTitle, isDark ? styles.filtersTitleDark : null]}>
        {t.filtersTitle}
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersRow}
      >
        {ADMIN_LIVRAISON_FILTERS.map((item) => {
          const active = filtre === item;

          return (
            <TouchableOpacity
              key={item}
              activeOpacity={0.82}
              style={[
                styles.filterButton,
                isDark ? styles.filterButtonDark : null,
                active ? styles.filterButtonActive : null,
              ]}
              onPress={() => setFiltre(item)}
            >
              <Text
                style={[
                  styles.filterText,
                  isDark ? styles.filterTextDark : null,
                  active ? styles.filterTextActive : null,
                ]}
              >
                {getLabel(item, t)}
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
                  {compteurs?.[item] ?? 0}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

export default AdminLivraisonFilters;