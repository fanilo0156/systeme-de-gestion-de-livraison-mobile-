import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/updateStatut.styles";

function normaliserTexte(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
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

function obtenirDatePrevue(livraison) {
  return (
    livraison?.datePrevueLivraison ||
    livraison?.date_prevue_livraison ||
    livraison?.datePrevue ||
    livraison?.date_prevue ||
    ""
  );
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
  const statut = normaliserTexte(livraison?.statut);

  if (statut.includes("attente")) {
    return {
      label: t.waiting,
      color: "#D97706",
      bg: "#FEF3C7",
      icon: "clock-time-four-outline",
    };
  }

  if (statut.includes("cours")) {
    return {
      label: t.inProgress,
      color: "#2563EB",
      bg: "#DBEAFE",
      icon: "truck-delivery-outline",
    };
  }

  if (statut.includes("livre") || statut.includes("termine")) {
    return {
      label: t.delivered,
      color: "#16A34A",
      bg: "#DCFCE7",
      icon: "check-circle-outline",
    };
  }

  if (statut.includes("annul")) {
    return {
      label: t.cancelled,
      color: "#DC2626",
      bg: "#FEE2E2",
      icon: "close-circle-outline",
    };
  }

  return {
    label: livraison?.statut || t.statusMissing,
    color: "#64748B",
    bg: "#F1F5F9",
    icon: "information-outline",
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

function CarteResumeUpdateStatut({ livraison, isDark, t }) {
  const statut = obtenirStatut(livraison, t);
  const priorite = obtenirPriorite(livraison, t);

  return (
    <View style={[styles.summaryCard, isDark ? styles.summaryCardDark : null]}>
      <View style={styles.summaryTop}>
        <View style={styles.summaryIconBox}>
          <MaterialCommunityIcons
            name="truck-delivery-outline"
            size={38}
            color="#3B82F6"
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text
            style={[styles.summaryTitle, isDark ? styles.summaryTitleDark : null]}
          >
            {obtenirNom(livraison, t)}
          </Text>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="map-marker"
              size={18}
              color="#3B82F6"
            />
            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirDestination(livraison, t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="calendar-month-outline"
              size={18}
              color={isDark ? "#CBD5E1" : "#334155"}
            />
            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {formaterDate(obtenirDatePrevue(livraison), t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="truck-outline"
              size={18}
              color={isDark ? "#CBD5E1" : "#334155"}
            />
            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirVehicule(livraison, t)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.badgeRow}>
        <Badge
          label={statut.label}
          color={statut.color}
          bg={statut.bg}
          icon={statut.icon}
        />

        <Badge
          label={`${t.priority} ${priorite.label.toLowerCase()}`}
          color={priorite.color}
          bg={priorite.bg}
          icon={priorite.icon}
        />
      </View>
    </View>
  );
}

export default CarteResumeUpdateStatut;