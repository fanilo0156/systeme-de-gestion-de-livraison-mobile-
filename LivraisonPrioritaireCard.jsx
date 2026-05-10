import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useLanguage } from "../../hooks/useLanguage";
import { useTheme } from "../../hooks/useTheme";

import livraisonPrioritaireTranslations from "../../i18n/livraisonPrioritaire.translations";

import {
  formaterDatePrioritaire,
  formaterValeurPrioritaire,
  obtenirPrioriteMetaPrioritaire,
  obtenirStatutMetaPrioritaire,
} from "../../utils/livraisonPrioritaire.utils";

import styles from "../../styles/livraisonPrioritaire.styles";

function Badge({ meta }) {
  return (
    <View style={[styles.badge, { backgroundColor: meta.bg }]}>
      <MaterialCommunityIcons
        name={meta.icon}
        size={15}
        color={meta.color}
      />

      <Text style={[styles.badgeText, { color: meta.color }]}>
        {meta.label}
      </Text>
    </View>
  );
}

function InfoLine({ icon, label, value, isDark }) {
  return (
    <View style={styles.infoLine}>
      <MaterialCommunityIcons
        name={icon}
        size={17}
        color={isDark ? "#CBD5E1" : "#64748B"}
      />

      <Text
        style={[styles.infoText, isDark ? styles.infoTextDark : null]}
        numberOfLines={2}
      >
        {label}: {value || "—"}
      </Text>
    </View>
  );
}

function DetailCard({ icon, label, value, isDark }) {
  return (
    <View style={styles.detailWrapper}>
      <View style={[styles.detailCard, isDark ? styles.detailCardDark : null]}>
        <MaterialCommunityIcons
          name={icon}
          size={21}
          color={isDark ? "#60A5FA" : "#2563EB"}
        />

        <Text
          style={[
            styles.detailLabel,
            isDark ? styles.detailLabelDark : null,
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>

        <Text
          style={[
            styles.detailValue,
            isDark ? styles.detailValueDark : null,
          ]}
          numberOfLines={1}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}

function CardHeader({ t, loading, onRefresh, isDark }) {
  return (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <View style={styles.titleIconBox}>
          <MaterialCommunityIcons
            name="alert-decagram-outline"
            size={27}
            color="#EA580C"
          />
        </View>

        <View style={styles.titleBox}>
          <Text style={[styles.title, isDark ? styles.titleDark : null]}>
            {t.title}
          </Text>

          <Text
            style={[styles.subtitle, isDark ? styles.subtitleDark : null]}
            numberOfLines={2}
          >
            {t.subtitle}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.84}
        style={[
          styles.refreshButton,
          loading ? styles.refreshButtonDisabled : null,
        ]}
        disabled={loading}
        onPress={onRefresh}
      >
        <MaterialCommunityIcons
          name="refresh"
          size={18}
          color="#FFFFFF"
        />

        <Text style={styles.refreshText}>{t.refresh}</Text>
      </TouchableOpacity>
    </View>
  );
}

function LivraisonPrioritaireCard({
  livraison,
  loading,
  error,
  onRefresh,
}) {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const t =
    livraisonPrioritaireTranslations[language] ||
    livraisonPrioritaireTranslations.fr;

  const statutMeta = obtenirStatutMetaPrioritaire(livraison?.statut, t);
  const prioriteMeta = obtenirPrioriteMetaPrioritaire(livraison?.priorite, t);

  return (
    <View style={[styles.card, isDark ? styles.cardDark : null]}>
      <CardHeader
        t={t}
        loading={loading}
        onRefresh={onRefresh}
        isDark={isDark}
      />

      {loading ? (
        <View style={styles.loadingContent}>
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
      ) : null}

      {!loading && error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorTitle}>{t.loadError}</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      {!loading && !error && !livraison ? (
        <View style={styles.emptyBox}>
          <View style={styles.emptyIconBox}>
            <MaterialCommunityIcons
              name="truck-alert-outline"
              size={34}
              color="#2563EB"
            />
          </View>

          <Text
            style={[styles.emptyTitle, isDark ? styles.emptyTitleDark : null]}
          >
            {t.emptyTitle}
          </Text>

          <Text
            style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}
          >
            {t.emptyText}
          </Text>
        </View>
      ) : null}

      {!loading && !error && livraison ? (
        <>
          <View style={styles.mainContent}>
            <View style={styles.deliveryIconBox}>
              <MaterialCommunityIcons
                name="truck-fast-outline"
                size={34}
                color="#2563EB"
              />
            </View>

            <View style={styles.deliveryContent}>
              <Text
                style={[
                  styles.deliveryTitle,
                  isDark ? styles.deliveryTitleDark : null,
                ]}
                numberOfLines={2}
              >
                {livraison.nomLivraison || t.notProvided}
              </Text>

              <InfoLine
                icon="map-marker-outline"
                label={t.destination}
                value={livraison.destination || t.notProvided}
                isDark={isDark}
              />

              <InfoLine
                icon="calendar-clock-outline"
                label={t.plannedDate}
                value={formaterDatePrioritaire(
                  livraison.datePrevueLivraison,
                  language
                )}
                isDark={isDark}
              />
            </View>

            <View style={styles.badgeColumn}>
              <Badge meta={statutMeta} />
              <Badge meta={prioriteMeta} />
            </View>
          </View>

          <View style={styles.detailsGrid}>
            <DetailCard
              icon="chart-timeline-variant"
              label={t.priorityScore}
              value={formaterValeurPrioritaire(livraison.scorePriorite)}
              isDark={isDark}
            />

            <DetailCard
              icon="weight-kilogram"
              label={t.totalWeight}
              value={formaterValeurPrioritaire(livraison.poidsTotal, "kg")}
              isDark={isDark}
            />

            <DetailCard
              icon="truck-outline"
              label={t.automaticVehicle}
              value={
                livraison.vehiculeAutomatique ||
                t.notProvided
              }
              isDark={isDark}
            />

            <DetailCard
              icon="flag-outline"
              label={t.priority}
              value={prioriteMeta.label}
              isDark={isDark}
            />
          </View>
        </>
      ) : null}
    </View>
  );
}

export default LivraisonPrioritaireCard;