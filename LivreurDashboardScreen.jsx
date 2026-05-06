import { useLayoutEffect } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import ScreenContainer from "../../components/layout/ScreenContainer";
import { useLivreurDashboard } from "../../hooks/useLivreurDashboard";
import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import livreurTranslations from "../../i18n/livreur.translations";
import styles from "../../styles/livreurDashboard.styles";

function obtenirId(livraison) {
  return (
    livraison?.idlivraison ??
    livraison?.idLivraison ??
    livraison?.id_livraison ??
    livraison?.id ??
    ""
  );
}

function obtenirNom(livraison, t) {
  return (
    livraison?.nomLivraison ||
    livraison?.nom_livraison ||
    livraison?.nom ||
    t.delivery
  );
}

function obtenirDestination(livraison, t) {
  return livraison?.destination || t.destinationMissing;
}

function obtenirVehicule(livraison, t) {
  return (
    livraison?.typeVehicule ||
    livraison?.type_vehicule ||
    livraison?.vehicule ||
    t.vehicleMissing
  );
}

function obtenirPoids(livraison) {
  const poids =
    livraison?.poids ??
    livraison?.poidsTotal ??
    livraison?.poids_total ??
    livraison?.weight ??
    null;

  if (poids === null || poids === undefined || poids === "") return "—";

  return `${poids} kg`;
}

function obtenirProduits(livraison, t) {
  const quantite =
    livraison?.quantite ??
    livraison?.quantiteTotale ??
    livraison?.totalQuantite ??
    livraison?.nombreProduits ??
    livraison?.produitsCount ??
    null;

  if (quantite) return `${quantite} produit(s)`;

  if (livraison?.produits) return String(livraison.produits);

  return t.productsMissing;
}

function obtenirPriorite(livraison, t) {
  const priorite =
    livraison?.priorite ??
    livraison?.priority ??
    livraison?.niveauPriorite ??
    0;

  const nombre = Number(priorite);

  if (nombre >= 5) {
    return {
      label: t.priorityVeryHigh,
      color: "#DC2626",
      bg: "#FEE2E2",
      icon: "arrow-up-bold",
    };
  }

  if (nombre >= 4) {
    return {
      label: t.priorityHigh,
      color: "#EA580C",
      bg: "#FFEDD5",
      icon: "arrow-up-bold",
    };
  }

  if (nombre >= 3) {
    return {
      label: t.priorityMedium,
      color: "#D97706",
      bg: "#FEF3C7",
      icon: "minus",
    };
  }

  return {
    label: t.priorityLow,
    color: "#16A34A",
    bg: "#DCFCE7",
    icon: "arrow-down-bold",
  };
}

function obtenirStatut(livraison, t) {
  const raw = String(livraison?.statut || "").toLowerCase();

  if (raw.includes("attente")) {
    return {
      label: t.waiting,
      color: "#D97706",
      bg: "#FEF3C7",
      dot: "#F59E0B",
      isDone: false,
    };
  }

  if (raw.includes("cours")) {
    return {
      label: t.inProgress,
      color: "#2563EB",
      bg: "#DBEAFE",
      dot: "#2563EB",
      isDone: false,
    };
  }

  if (
    raw.includes("livre") ||
    raw.includes("livré") ||
    raw.includes("termine")
  ) {
    return {
      label: t.delivered,
      color: "#16A34A",
      bg: "#DCFCE7",
      dot: "#16A34A",
      isDone: true,
    };
  }

  if (raw.includes("annul")) {
    return {
      label: t.cancelled,
      color: "#DC2626",
      bg: "#FEE2E2",
      dot: "#DC2626",
      isDone: true,
    };
  }

  return {
    label: livraison?.statut || t.statusMissing,
    color: "#64748B",
    bg: "#F1F5F9",
    dot: "#64748B",
    isDone: false,
  };
}

function formaterDate(value, t) {
  if (!value) return t.dateMissing;

  const date = new Date(String(value).replace(" ", "T"));

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function obtenirDatePrevue(livraison) {
  return (
    livraison?.datePrevueLivraison ||
    livraison?.date_prevue_livraison ||
    livraison?.datePrevue ||
    livraison?.date_prevue ||
    ""
  );
}

function StatCard({ icon, value, label, color, bg, isDark }) {
  return (
    <View style={styles.statCardWrapper}>
      <View style={[styles.statCard, isDark ? styles.statCardDark : null]}>
        <View style={[styles.statIconBox, { backgroundColor: bg }]}>
          <MaterialCommunityIcons name={icon} size={31} color={color} />
        </View>

        <View>
          <Text style={[styles.statValue, isDark ? styles.statValueDark : null]}>
            {value}
          </Text>
          <Text style={[styles.statLabel, isDark ? styles.statLabelDark : null]}>
            {label}
          </Text>
        </View>
      </View>
    </View>
  );
}

function Badge({ label, color, bg, icon }) {
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      {icon ? (
        <MaterialCommunityIcons
          name={icon}
          size={14}
          color={color}
          style={{ marginRight: 5 }}
        />
      ) : null}
      <Text style={[styles.badgeText, { color }]}>{label}</Text>
    </View>
  );
}

function ProchaineLivraisonCard({ livraison, navigation, isDark, t }) {
  if (!livraison) {
    return (
      <View style={[styles.emptyCard, isDark ? styles.emptyCardDark : null]}>
        <MaterialCommunityIcons
          name="truck-delivery-outline"
          size={42}
          color="#94A3B8"
        />
        <Text style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}>
          {t.noNextDelivery}
        </Text>
      </View>
    );
  }

  const priorite = obtenirPriorite(livraison, t);
  const statut = obtenirStatut(livraison, t);
  const idLivraison = obtenirId(livraison);

  return (
    <View style={[styles.deliveryCard, isDark ? styles.deliveryCardDark : null]}>
      <View style={styles.deliveryTop}>
        <View style={[styles.deliveryIconBox, { backgroundColor: "#EFF6FF" }]}>
          <MaterialCommunityIcons
            name="package-variant-closed"
            size={34}
            color="#3B82F6"
          />
        </View>

        <View style={styles.deliveryContent}>
          <Text
            style={[
              styles.deliveryTitle,
              isDark ? styles.deliveryTitleDark : null,
            ]}
          >
            {obtenirNom(livraison, t)}
          </Text>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="map-marker-outline"
              size={18}
              color={isDark ? "#CBD5E1" : "#64748B"}
            />
            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirDestination(livraison, t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="calendar-month-outline"
              size={18}
              color={isDark ? "#CBD5E1" : "#64748B"}
            />
            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {formaterDate(obtenirDatePrevue(livraison), t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="truck-delivery-outline"
              size={18}
              color={isDark ? "#CBD5E1" : "#64748B"}
            />
            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirVehicule(livraison, t)} • {obtenirPoids(livraison)}
            </Text>
          </View>
        </View>

        <View style={styles.badgeColumn}>
          <Badge
            label={`${t.priority} ${priorite.label.toLowerCase()}`}
            color={priorite.color}
            bg={priorite.bg}
            icon={priorite.icon}
          />

          <Badge
            label={statut.label}
            color={statut.color}
            bg={statut.bg}
            icon="circle"
          />
        </View>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[styles.outlineButton, isDark ? styles.outlineButtonDark : null]}
          onPress={() =>
            navigation.navigate("LivreurLivraisonDetail", { idLivraison })
          }
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="eye-outline"
            size={20}
            color={isDark ? "#60A5FA" : "#3B82F6"}
          />
          <Text
            style={[
              styles.outlineButtonText,
              isDark ? styles.outlineButtonTextDark : null,
            ]}
          >
            {t.viewDetails}
          </Text>
        </TouchableOpacity>

        {!statut.isDone ? (
          <TouchableOpacity
            style={[styles.primaryButton, isDark ? styles.primaryButtonDark : null]}
            onPress={() => navigation.navigate("UpdateStatut", { idLivraison })}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons
              name="pencil-outline"
              size={20}
              color="#FFFFFF"
            />
            <Text style={styles.primaryButtonText}>{t.changeStatus}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

function RecentLivraisonCard({ livraison, navigation, isDark, t }) {
  const priorite = obtenirPriorite(livraison, t);
  const statut = obtenirStatut(livraison, t);
  const idLivraison = obtenirId(livraison);

  return (
    <View style={[styles.recentCard, isDark ? styles.recentCardDark : null]}>
      <View style={[styles.recentIconBox, { backgroundColor: priorite.bg }]}>
        <MaterialCommunityIcons
          name="package-variant-closed"
          size={30}
          color={priorite.color}
        />
      </View>

      <View style={styles.recentMiddle}>
        <Text style={[styles.recentTitle, isDark ? styles.recentTitleDark : null]}>
          {obtenirNom(livraison, t)}
        </Text>

        <Text style={[styles.recentMeta, isDark ? styles.recentMetaDark : null]}>
          {obtenirDestination(livraison, t)}
        </Text>

        <Text style={[styles.recentMeta, isDark ? styles.recentMetaDark : null]}>
          {formaterDate(obtenirDatePrevue(livraison), t)} •{" "}
          {obtenirVehicule(livraison, t)}
        </Text>

        <Text style={[styles.recentMeta, isDark ? styles.recentMetaDark : null]}>
          {obtenirProduits(livraison, t)} • {obtenirPoids(livraison)}
        </Text>
      </View>

      <View style={styles.recentActions}>
        <Badge
          label={priorite.label}
          color={priorite.color}
          bg={priorite.bg}
          icon={priorite.icon}
        />

        <Badge label={statut.label} color={statut.color} bg={statut.bg} icon="circle" />

        <TouchableOpacity
          style={[styles.smallButton, isDark ? styles.smallButtonDark : null]}
          onPress={() =>
            navigation.navigate("LivreurLivraisonDetail", { idLivraison })
          }
        >
          <Text
            style={[
              styles.smallButtonText,
              isDark ? styles.smallButtonTextDark : null,
            ]}
          >
            {t.viewDetails}
          </Text>
        </TouchableOpacity>

        {!statut.isDone ? (
          <TouchableOpacity
            style={[styles.smallButton, isDark ? styles.smallButtonDark : null]}
            onPress={() => navigation.navigate("UpdateStatut", { idLivraison })}
          >
            <Text
              style={[
                styles.smallButtonText,
                isDark ? styles.smallButtonTextDark : null,
              ]}
            >
              {t.updateStatus}
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

function LivreurDashboardScreen({ navigation }) {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const t = livreurTranslations[language] || livreurTranslations.fr;

  const {
    statistiques,
    prochaineLivraison,
    derniereLivraison,
    livraisonsRecentes,
    livraisonsDuJour,
    chargement,
    refreshing,
    erreur,
    actualiser,
  } = useLivreurDashboard();

  useLayoutEffect(() => {
    navigation.setOptions({
      onRefresh: actualiser,
    });
  }, [navigation, actualiser]);

  if (chargement) {
    return (
      <ScreenContainer>
        <View style={[styles.loadingBox, isDark ? styles.loadingBoxDark : null]}>
          <ActivityIndicator size="large" color="#3B82F6" />
          <Text style={[styles.loadingText, isDark ? styles.loadingTextDark : null]}>
            {t.loadingDashboard}
          </Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer refreshing={refreshing} onRefresh={actualiser}>
      {erreur ? (
        <View style={[styles.errorBox, isDark ? styles.errorBoxDark : null]}>
          <Text style={[styles.errorTitle, isDark ? styles.errorTitleDark : null]}>
            {t.apiError}
          </Text>

          <Text style={[styles.errorText, isDark ? styles.errorTextDark : null]}>
            {erreur}
          </Text>

          <TouchableOpacity style={styles.retryButton} onPress={actualiser}>
            <MaterialCommunityIcons name="refresh" size={20} color="#DC2626" />
            <Text style={styles.retryText}>{t.retry}</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <View style={[styles.heroCard, isDark ? styles.heroCardDark : null]}>
        <Text style={styles.heroSmallText}>{t.todayActivity}</Text>

        <Text style={styles.heroTitle}>
          {livraisonsDuJour.length} {t.deliveryToday}
        </Text>

        <Text style={styles.heroDescription}>{t.dashboardDescription}</Text>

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
          value={statistiques.total}
          label={t.total}
          color="#3B82F6"
          bg="#DBEAFE"
          isDark={isDark}
        />

        <StatCard
          icon="clock-time-four-outline"
          value={statistiques.attente}
          label={t.waiting}
          color="#F59E0B"
          bg="#FEF3C7"
          isDark={isDark}
        />

        <StatCard
          icon="truck-delivery-outline"
          value={statistiques.enCours}
          label={t.inProgress}
          color="#3B82F6"
          bg="#DBEAFE"
          isDark={isDark}
        />

        <StatCard
          icon="check-circle-outline"
          value={statistiques.terminees}
          label={t.completed}
          color="#16A34A"
          bg="#DCFCE7"
          isDark={isDark}
        />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, isDark ? styles.sectionTitleDark : null]}>
          {t.nextDelivery}
        </Text>
      </View>

      <ProchaineLivraisonCard
        livraison={prochaineLivraison}
        navigation={navigation}
        isDark={isDark}
        t={t}
      />

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, isDark ? styles.sectionTitleDark : null]}>
          {t.recentDeliveries}
        </Text>

        <TouchableOpacity onPress={() => navigation.navigate("MesLivraisons")}>
          <Text style={styles.seeAllText}>{t.seeAll}</Text>
        </TouchableOpacity>
      </View>

      {livraisonsRecentes.length > 0 ? (
        livraisonsRecentes.map((item) => (
          <RecentLivraisonCard
            key={String(obtenirId(item))}
            livraison={item}
            navigation={navigation}
            isDark={isDark}
            t={t}
          />
        ))
      ) : (
        <View style={[styles.emptyCard, isDark ? styles.emptyCardDark : null]}>
          <MaterialCommunityIcons
            name="clipboard-check-outline"
            size={42}
            color="#94A3B8"
          />

          <Text style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}>
            {t.noRecentDelivery}
          </Text>
        </View>
      )}

      {derniereLivraison ? (
        <View style={[styles.emptyCard, isDark ? styles.emptyCardDark : null]}>
          <MaterialCommunityIcons
            name="check-circle-outline"
            size={38}
            color="#16A34A"
          />

          <Text style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}>
            {t.lastCompletedDelivery} : {obtenirNom(derniereLivraison, t)}
          </Text>
        </View>
      ) : null}
    </ScreenContainer>
  );
}

export default LivreurDashboardScreen;