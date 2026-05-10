import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/updateStatut.styles";

function StatusOption({
  option,
  selected,
  onSelect,
  isDark,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.82}
      style={[
        styles.statusOption,
        isDark ? styles.statusOptionDark : null,
        selected ? styles.statusOptionSelected : null,
      ]}
      onPress={() => onSelect(option.value)}
    >
      <View style={[styles.statusIconBox, { backgroundColor: option.bg }]}>
        <MaterialCommunityIcons
          name={option.icon}
          size={24}
          color={option.color}
        />
      </View>

      <View style={styles.statusOptionContent}>
        <Text
          style={[
            styles.statusOptionTitle,
            isDark ? styles.statusOptionTitleDark : null,
          ]}
        >
          {option.label}
        </Text>

        <Text
          style={[
            styles.statusOptionDescription,
            isDark ? styles.statusOptionDescriptionDark : null,
          ]}
        >
          {option.description}
        </Text>
      </View>

      <MaterialCommunityIcons
        name={selected ? "radiobox-marked" : "radiobox-blank"}
        size={24}
        color={selected ? "#2563EB" : isDark ? "#CBD5E1" : "#94A3B8"}
      />
    </TouchableOpacity>
  );
}

function UpdateStatutForm({
  statusOptions,
  statutSelectionne,
  setStatutSelectionne,
  note,
  setNote,
  envoi,
  t,
  isDark,
  onSubmit,
}) {
  return (
    <View>
      <Text style={[styles.sectionTitle, isDark ? styles.sectionTitleDark : null]}>
        {t.chooseStatus || "Choisir un statut"}
      </Text>

      <View style={styles.statusList}>
        {statusOptions.map((option) => (
          <StatusOption
            key={option.value}
            option={option}
            selected={statutSelectionne === option.value}
            onSelect={setStatutSelectionne}
            isDark={isDark}
          />
        ))}
      </View>

      <Text style={[styles.noteLabel, isDark ? styles.noteLabelDark : null]}>
        {t.note || "Note"}
      </Text>

      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder={t.notePlaceholder || "Ajouter une note optionnelle..."}
        placeholderTextColor="#94A3B8"
        multiline
        style={[
          styles.noteInput,
          isDark ? styles.noteInputDark : null,
        ]}
      />

      <TouchableOpacity
        activeOpacity={0.86}
        style={[
          styles.submitButton,
          envoi ? styles.submitButtonDisabled : null,
        ]}
        onPress={onSubmit}
        disabled={envoi}
      >
        <MaterialCommunityIcons
          name="content-save-check-outline"
          size={22}
          color="#FFFFFF"
        />

        <Text style={styles.submitText}>
          {envoi ? t.updating || "Mise à jour..." : t.submit || "Mettre à jour"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default UpdateStatutForm;