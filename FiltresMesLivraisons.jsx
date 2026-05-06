import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/mesLivraisons.styles";

function FilterButton({ label, active, onPress, icon, isDark }) {
  return (
    <TouchableOpacity
      style={[
        styles.filterButton,
        isDark ? styles.filterButtonDark : null,
        active ? styles.filterButtonActive : null,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {icon ? (
        <MaterialCommunityIcons
          name={icon}
          size={17}
          color={active ? "#FFFFFF" : isDark ? "#CBD5E1" : "#0F172A"}
          style={{ marginRight: 6 }}
        />
      ) : null}

      <Text
        style={[
          styles.filterText,
          isDark ? styles.filterTextDark : null,
          active ? styles.filterTextActive : null,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function FiltresMesLivraisons({
  recherche,
  setRecherche,
  filtreStatut,
  setFiltreStatut,
  filtreTemps,
  dateInput,
  setDateInput,
  appliquerFiltreToutes,
  appliquerFiltreAujourdHui,
  appliquerFiltreDate,
  isDark,
  t,
}) {
  return (
    <View>
      <View style={[styles.searchBox, isDark ? styles.searchBoxDark : null]}>
        <MaterialCommunityIcons
          name="magnify"
          size={27}
          color={isDark ? "#CBD5E1" : "#94A3B8"}
        />

        <TextInput
          style={[styles.searchInput, isDark ? styles.searchInputDark : null]}
          placeholder={t.searchDelivery}
          placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
          value={recherche}
          onChangeText={setRecherche}
        />
      </View>

      <View style={styles.filterRow}>
        <FilterButton
          label={t.all}
          icon="format-list-bulleted"
          active={filtreStatut === "toutes" && filtreTemps === "toutes"}
          onPress={() => {
            setFiltreStatut("toutes");
            appliquerFiltreToutes();
          }}
          isDark={isDark}
        />

        <FilterButton
          label={t.waiting}
          icon="clock-time-four-outline"
          active={filtreStatut === "attente"}
          onPress={() => setFiltreStatut("attente")}
          isDark={isDark}
        />

        <FilterButton
          label={t.inProgress}
          icon="truck-delivery-outline"
          active={filtreStatut === "cours"}
          onPress={() => setFiltreStatut("cours")}
          isDark={isDark}
        />

        <FilterButton
          label={t.today}
          icon="calendar-today"
          active={filtreTemps === "today"}
          onPress={appliquerFiltreAujourdHui}
          isDark={isDark}
        />
      </View>

      <View
        style={[styles.dateFilterBox, isDark ? styles.dateFilterBoxDark : null]}
      >
        <View style={styles.dateFilterRow}>
          <TextInput
            style={[styles.dateInput, isDark ? styles.dateInputDark : null]}
            placeholder={t.datePlaceholder}
            placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
            value={dateInput}
            onChangeText={setDateInput}
            autoCapitalize="none"
          />

          <TouchableOpacity
            style={styles.applyDateButton}
            onPress={() => appliquerFiltreDate(dateInput)}
            activeOpacity={0.8}
          >
            <Text style={styles.applyDateText}>{t.apply}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default FiltresMesLivraisons;