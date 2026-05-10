import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/historiqueLivreur.styles";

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

function FiltresHistoriqueLivreur({
  recherche,
  setRecherche,
  filtrePeriode,
  dateInput,
  setDateInput,
  appliquerToutes,
  appliquerAujourdHui,
  appliquerSemaine,
  appliquerMois,
  appliquerDate,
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
          placeholder={t.searchPlaceholder}
          placeholderTextColor={isDark ? "#64748B" : "#94A3B8"}
          value={recherche}
          onChangeText={setRecherche}
        />
      </View>

      <View style={styles.filterRow}>
        <FilterButton
          label={t.all}
          icon="format-list-bulleted"
          active={filtrePeriode === "all"}
          onPress={appliquerToutes}
          isDark={isDark}
        />

        <FilterButton
          label={t.today}
          icon="calendar-today"
          active={filtrePeriode === "today"}
          onPress={appliquerAujourdHui}
          isDark={isDark}
        />

        <FilterButton
          label={t.thisWeek}
          icon="calendar-week"
          active={filtrePeriode === "week"}
          onPress={appliquerSemaine}
          isDark={isDark}
        />

        <FilterButton
          label={t.thisMonth}
          icon="calendar-month"
          active={filtrePeriode === "month"}
          onPress={appliquerMois}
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
            onPress={() => appliquerDate(dateInput)}
            activeOpacity={0.8}
          >
            <Text style={styles.applyDateText}>{t.apply}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default FiltresHistoriqueLivreur;