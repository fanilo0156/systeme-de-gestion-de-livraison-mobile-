import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { useAdminLivraisons } from "../../hooks/useAdminLivraisons";

import AdminHeaderActions from "../../components/admin/AdminHeaderActions";
import AdminLivraisonCard from "../../components/admin/livraisons/AdminLivraisonCard";
import AdminLivraisonFilters from "../../components/admin/livraisons/AdminLivraisonFilters";

import adminLivraisonsTranslations from "../../i18n/adminLivraisons.translations";
import styles from "../../styles/adminLivraisons.styles";

function AdminLivraisonsScreen({ navigation }) {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const t =
    adminLivraisonsTranslations[language] ||
    adminLivraisonsTranslations.fr;

  const {
    livraisonsFiltrees,
    recherche,
    filtre,
    compteurs,
    chargement,
    refreshing,
    erreur,
    setRecherche,
    setFiltre,
    actualiser,
  } = useAdminLivraisons(t);

  const nombreResultats = livraisonsFiltrees.length;

  function renderHeader() {
    return (
      <>
        <View style={styles.header}>
          <View style={{ flex: 1, paddingRight: 170 }}>
            <Text style={[styles.hello, isDark ? styles.helloDark : null]}>
              {t.hello}
            </Text>

            <Text style={[styles.title, isDark ? styles.titleDark : null]}>
              {t.title}
            </Text>

            <Text style={[styles.subtitle, isDark ? styles.subtitleDark : null]}>
              {t.subtitle}
            </Text>
          </View>
        </View>

        {erreur ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorTitle}>{t.errorTitle}</Text>
            <Text style={styles.errorText}>{erreur}</Text>

            <TouchableOpacity style={styles.retryButton} onPress={actualiser}>
              <Text style={styles.retryText}>{t.retry}</Text>
            </TouchableOpacity>
          </View>
        ) : null}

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
            placeholderTextColor={isDark ? "#94A3B8" : "#94A3B8"}
            style={[styles.searchInput, isDark ? styles.searchInputDark : null]}
          />
        </View>

        <AdminLivraisonFilters
          filtre={filtre}
          setFiltre={setFiltre}
          compteurs={compteurs}
          t={t}
          isDark={isDark}
        />

        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              isDark ? styles.sectionTitleDark : null,
            ]}
          >
            {t.listTitle}
          </Text>

          <Text
            style={[styles.resultText, isDark ? styles.resultTextDark : null]}
          >
            {nombreResultats}{" "}
            {nombreResultats > 1 ? t.results : t.result}
          </Text>
        </View>
      </>
    );
  }

  function renderEmpty() {
    if (chargement) {
      return (
        <View
          style={[styles.loadingBox, isDark ? styles.loadingBoxDark : null]}
        >
          <ActivityIndicator size="large" color="#2563EB" />

          <Text
            style={[styles.loadingText, isDark ? styles.loadingTextDark : null]}
          >
            {t.loading}
          </Text>
        </View>
      );
    }

    return (
      <View style={[styles.emptyCard, isDark ? styles.emptyCardDark : null]}>
        <MaterialCommunityIcons
          name="package-variant"
          size={42}
          color="#94A3B8"
        />

        <Text
          style={[styles.emptyTitle, isDark ? styles.emptyTitleDark : null]}
        >
          {t.noDeliveryTitle}
        </Text>

        <Text style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}>
          {t.noDeliveryText}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.page, isDark ? styles.pageDark : null]}>
      <AdminHeaderActions
        onRefresh={actualiser}
        refreshing={refreshing || chargement}
        notifications={[]}
      />

      <FlatList
        data={chargement ? [] : livraisonsFiltrees}
        keyExtractor={(item, index) =>
          String(item?.idlivraison || item?.id || index)
        }
        renderItem={({ item }) => (
          <AdminLivraisonCard
            livraison={item}
            navigation={navigation}
            isDark={isDark}
            t={t}
          />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={actualiser}
            tintColor="#2563EB"
            colors={["#2563EB"]}
          />
        }
      />
    </View>
  );
}

export default AdminLivraisonsScreen;