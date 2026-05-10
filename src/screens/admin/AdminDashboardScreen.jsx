import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { useAdminDashboard } from "../../hooks/useAdminDashboard";
import { useLivraisonPrioritaire } from "../../hooks/useLivraisonPrioritaire";

import adminDashboardTranslations from "../../i18n/adminDashboard.translations";
import livraisonPrioritaireTranslations from "../../i18n/livraisonPrioritaire.translations";

import AdminHeaderActions from "../../components/admin/AdminHeaderActions";
import LivraisonPrioritaireCard from "../../components/livraison/LivraisonPrioritaireCard";

import styles from "../../styles/adminDashboard.styles";

function normaliserTexte(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function obtenirReference(livraison) {
  return (
    livraison?.nomLivraison ||
    livraison?.reference ||
    livraison?.ref ||
    `Livraison #${livraison?.idlivraison || livraison?.id || ""}`
  );
}

function obtenirDestination(livraison, t) {
  return livraison?.destination || t.destinationMissing;
}

function obtenirVehicule(livraison, t) {
  return livraison?.typeVehicule || livraison?.vehicule || t.vehicleMissing;
}

function obtenirDate(livraison, t) {
  const value =
    livraison?.datePrevueLivraison ||
    livraison?.dateCreation ||
    livraison?.dateHeureLivraison ||
    "";

  if (!value) return t.dateMissing;

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

function obtenirPoids(livraison) {
  const poids = livraison?.poids ?? livraison?.poidsTotal ?? livraison?.weight;

  if (poids === undefined || poids === null || poids === "") return "—";

  return `${poids} kg`;
}

function obtenirStatut(livraison, t) {
  const statut = normaliserTexte(livraison?.statut);

  if (
    statut === "en_attente" ||
    statut === "en attente" ||
    statut === "attente"
  ) {
    return {
      label: t.statusPending,
      color: "#D97706",
      bg: "#FEF3C7",
      icon: "clock-outline",
    };
  }

  if (
    statut === "en_cours" ||
    statut === "encours" ||
    statut === "en cours"
  ) {
    return {
      label: t.statusProgress,
      color: "#2563EB",
      bg: "#DBEAFE",
      icon: "truck-fast-outline",
    };
  }

  if (statut === "livre" || statut === "livree") {
    return {
      label: t.statusDelivered,
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "check-circle-outline",
    };
  }

  if (statut === "termine" || statut === "terminee") {
    return {
      label: t.statusCompleted,
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "check-circle-outline",
    };
  }

  return {
    label: t.statusUnknown,
    color: "#64748B",
    bg: "#E2E8F0",
    icon: "help-circle-outline",
  };
}

function obtenirPriorite(livraison, t) {
  const priorite = Number(livraison?.priorite ?? 0);

  if (priorite === 5) {
    return {
      label: t.priorityVeryUrgent || "Très urgent",
      color: "#DC2626",
      bg: "#FEE2E2",
      icon: "alert-octagon-outline",
    };
  }

  if (priorite === 4) {
    return {
      label: t.priorityUrgent || "Urgent",
      color: "#EA580C",
      bg: "#FFEDD5",
      icon: "alert-circle-outline",
    };
  }

  if (priorite === 3) {
    return {
      label: t.priorityNormal || "Normal",
      color: "#2563EB",
      bg: "#DBEAFE",
      icon: "minus-circle-outline",
    };
  }

  if (priorite === 2) {
    return {
      label: t.priorityLow || "Faible",
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "arrow-down-bold-circle-outline",
    };
  }

  if (priorite === 1) {
    return {
      label: t.priorityVeryLow || "Très faible",
      color: "#64748B",
      bg: "#E2E8F0",
      icon: "arrow-down-circle-outline",
    };
  }

  return {
    label: t.notProvided || "—",
    color: "#64748B",
    bg: "#E2E8F0",
    icon: "help-circle-outline",
  };
}

function StatCard({ icon, label, value, color, bg, isDark }) {
  return (
    <View style={styles.statWrapper}>
      <View style={[styles.statCard, isDark ? styles.statCardDark : null]}>
        <View style={[styles.statIconBox, { backgroundColor: bg }]}>
          <MaterialCommunityIcons name={icon} size={27} color={color} />
        </View>

        <Text style={[styles.statValue, isDark ? styles.statValueDark : null]}>
          {value ?? 0}
        </Text>

        <Text style={[styles.statLabel, isDark ? styles.statLabelDark : null]}>
          {label}
        </Text>
      </View>
    </View>
  );
}

function QuickAction({ icon, label, onPress, isDark }) {
  return (
    <View style={styles.quickWrapper}>
      <TouchableOpacity
        style={[styles.quickCard, isDark ? styles.quickCardDark : null]}
        onPress={onPress}
        activeOpacity={0.82}
      >
        <View style={styles.quickIconBox}>
          <MaterialCommunityIcons name={icon} size={24} color="#2563EB" />
        </View>

        <Text style={[styles.quickText, isDark ? styles.quickTextDark : null]}>
          {label}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function Badge({ label, color, bg, icon }) {
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <MaterialCommunityIcons
        name={icon}
        size={14}
        color={color}
        style={{ marginRight: 5 }}
      />

      <Text style={[styles.badgeText, { color }]}>{label}</Text>
    </View>
  );
}

function DeliveryCard({ livraison, navigation, isDark, t }) {
  const statut = obtenirStatut(livraison, t);
  const priorite = obtenirPriorite(livraison, t);

  function ouvrirDetail() {
    navigation.navigate("AdminLivraisonDetail", {
      idLivraison: livraison?.idlivraison || livraison?.id,
      livraisonInitiale: livraison,
    });
  }

  return (
    <TouchableOpacity
      style={[styles.deliveryCard, isDark ? styles.deliveryCardDark : null]}
      onPress={ouvrirDetail}
      activeOpacity={0.84}
    >
      <View style={styles.deliveryTop}>
        <View style={styles.deliveryIconBox}>
          <MaterialCommunityIcons
            name="package-variant-closed"
            size={30}
            color="#2563EB"
          />
        </View>

        <View style={styles.deliveryContent}>
          <Text
            style={[
              styles.deliveryTitle,
              isDark ? styles.deliveryTitleDark : null,
            ]}
            numberOfLines={1}
          >
            {obtenirReference(livraison)}
          </Text>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="map-marker-outline"
              size={17}
              color={isDark ? "#CBD5E1" : "#64748B"}
            />

            <Text
              style={[styles.infoText, isDark ? styles.infoTextDark : null]}
              numberOfLines={1}
            >
              {obtenirDestination(livraison, t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="calendar-month-outline"
              size={17}
              color={isDark ? "#CBD5E1" : "#64748B"}
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirDate(livraison, t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="truck-outline"
              size={17}
              color={isDark ? "#CBD5E1" : "#64748B"}
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirVehicule(livraison, t)} • {obtenirPoids(livraison)}
            </Text>
          </View>
        </View>

        <View style={styles.badgeColumn}>
          <Badge
            label={statut.label}
            color={statut.color}
            bg={statut.bg}
            icon={statut.icon}
          />

          <Badge
            label={priorite.label}
            color={priorite.color}
            bg={priorite.bg}
            icon={priorite.icon}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

function EmptyCard({ text, icon, isDark }) {
  return (
    <View style={[styles.emptyCard, isDark ? styles.emptyCardDark : null]}>
      <MaterialCommunityIcons name={icon} size={34} color="#94A3B8" />

      <Text style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}>
        {text}
      </Text>
    </View>
  );
}

function AdminDashboardScreen({ navigation }) {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const t = adminDashboardTranslations[language] || adminDashboardTranslations.fr;

  const tPrioritaire =
    livraisonPrioritaireTranslations[language] ||
    livraisonPrioritaireTranslations.fr;

  const {
    statistiques,
    livraisonsRecentes,
    livraisonsUrgentes,
    chargement,
    refreshing,
    erreur,
    actualiser,
  } = useAdminDashboard();

  const {
    livraisonPrioritaire,
    loadingPrioritaire,
    errorPrioritaire,
    refreshLivraisonPrioritaire,
  } = useLivraisonPrioritaire(tPrioritaire);

  const stats = statistiques || {
    totalLivraisons: 0,
    totalLivreurs: 0,
    enAttente: 0,
    enCours: 0,
    livrees: 0,
    urgentes: 0,
  };

  const urgentes = Array.isArray(livraisonsUrgentes)
    ? livraisonsUrgentes
    : [];

  const recentes = Array.isArray(livraisonsRecentes)
    ? livraisonsRecentes
    : [];

  async function actualiserDashboardComplet() {
    await Promise.all([
      actualiser?.(),
      refreshLivraisonPrioritaire?.(),
    ]);
  }

  if (chargement) {
    return (
      <View style={[styles.page, isDark ? styles.pageDark : null]}>
        <AdminHeaderActions
          onRefresh={actualiserDashboardComplet}
          refreshing={refreshing || chargement}
          notifications={[]}
        />

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View
            style={[styles.loadingBox, isDark ? styles.loadingBoxDark : null]}
          >
            <ActivityIndicator size="large" color="#2563EB" />

            <Text
              style={[
                styles.loadingText,
                isDark ? styles.loadingTextDark : null,
              ]}
            >
              {t.loading}
            </Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.page, isDark ? styles.pageDark : null]}>
      <AdminHeaderActions
        onRefresh={actualiserDashboardComplet}
        refreshing={refreshing || loadingPrioritaire}
        notifications={[]}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={actualiserDashboardComplet}
            tintColor="#2563EB"
            colors={["#2563EB"]}
          />
        }
      >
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

            <TouchableOpacity
              style={styles.retryButton}
              onPress={actualiserDashboardComplet}
              activeOpacity={0.82}
            >
              <Text style={styles.retryText}>{t.retry}</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <View style={[styles.heroCard, isDark ? styles.heroCardDark : null]}>
          <Text style={styles.heroSmallText}>{t.todayActivity}</Text>

          <Text style={styles.heroTitle}>
            {stats.totalLivraisons} livraisons suivies
          </Text>

          <Text style={styles.heroText}>{t.dashboardText}</Text>

          <MaterialCommunityIcons
            name="truck-delivery-outline"
            size={128}
            color="#FFFFFF"
            style={styles.heroIcon}
          />
        </View>

        <View style={styles.statsGrid}>
          <StatCard
            icon="package-variant-closed"
            label={t.totalDeliveries}
            value={stats.totalLivraisons}
            color="#2563EB"
            bg="#DBEAFE"
            isDark={isDark}
          />

          <StatCard
            icon="account-group-outline"
            label={t.totalDrivers}
            value={stats.totalLivreurs}
            color="#7C3AED"
            bg="#EDE9FE"
            isDark={isDark}
          />

          <StatCard
            icon="clock-outline"
            label={t.pending}
            value={stats.enAttente}
            color="#D97706"
            bg="#FEF3C7"
            isDark={isDark}
          />

          <StatCard
            icon="truck-fast-outline"
            label={t.inProgress}
            value={stats.enCours}
            color="#2563EB"
            bg="#DBEAFE"
            isDark={isDark}
          />

          <StatCard
            icon="check-circle-outline"
            label={t.delivered}
            value={stats.livrees}
            color="#16A34A"
            bg="#DCFCE7"
            isDark={isDark}
          />

          <StatCard
            icon="alert-decagram-outline"
            label={t.urgent}
            value={stats.urgentes}
            color="#DC2626"
            bg="#FEE2E2"
            isDark={isDark}
          />
        </View>

        <LivraisonPrioritaireCard
          livraison={livraisonPrioritaire}
          loading={loadingPrioritaire}
          error={errorPrioritaire}
          onRefresh={refreshLivraisonPrioritaire}
        />

        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              isDark ? styles.sectionTitleDark : null,
            ]}
          >
            {t.quickActions}
          </Text>
        </View>

        <View style={styles.quickGrid}>
          <QuickAction
            icon="truck-delivery-outline"
            label={t.viewDeliveries}
            onPress={() => navigation.navigate("AdminLivraisons")}
            isDark={isDark}
          />

          <QuickAction
            icon="plus-circle-outline"
            label={t.createDelivery}
            onPress={() => navigation.navigate("AdminCreateLivraison")}
            isDark={isDark}
          />

          <QuickAction
            icon="account-group-outline"
            label={t.manageDrivers}
            onPress={() => navigation.navigate("AdminGestionLivreur")}
            isDark={isDark}
          />

          <QuickAction
            icon="history"
            label={t.viewHistory}
            onPress={() => navigation.navigate("AdminHistorique")}
            isDark={isDark}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              isDark ? styles.sectionTitleDark : null,
            ]}
          >
            {t.urgentDeliveries}
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate("AdminLivraisons")}
            activeOpacity={0.75}
          >
            <Text style={styles.seeAllText}>{t.seeAll}</Text>
          </TouchableOpacity>
        </View>

        {urgentes.length ? (
          urgentes.map((item) => (
            <DeliveryCard
              key={`urgent-${item.idlivraison || item.id}`}
              livraison={item}
              navigation={navigation}
              isDark={isDark}
              t={t}
            />
          ))
        ) : (
          <EmptyCard
            text={t.noUrgent}
            icon="shield-check-outline"
            isDark={isDark}
          />
        )}

        <View style={styles.sectionHeader}>
          <Text
            style={[
              styles.sectionTitle,
              isDark ? styles.sectionTitleDark : null,
            ]}
          >
            {t.recentDeliveries}
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate("AdminLivraisons")}
            activeOpacity={0.75}
          >
            <Text style={styles.seeAllText}>{t.seeAll}</Text>
          </TouchableOpacity>
        </View>

        {recentes.length ? (
          recentes.map((item) => (
            <DeliveryCard
              key={`recent-${item.idlivraison || item.id}`}
              livraison={item}
              navigation={navigation}
              isDark={isDark}
              t={t}
            />
          ))
        ) : (
          <EmptyCard
            text={t.noDelivery}
            icon="package-variant"
            isDark={isDark}
          />
        )}
      </ScrollView>
    </View>
  );
}

export default AdminDashboardScreen;