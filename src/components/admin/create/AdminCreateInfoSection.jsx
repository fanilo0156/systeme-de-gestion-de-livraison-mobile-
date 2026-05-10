import { Text, TextInput, View } from "react-native";

import AdminFormSection from "./AdminFormSection";
import AdminSelectButton from "./AdminSelectButton";

import styles from "../../../styles/adminCreateLivraison.styles";

function AdminCreateInfoSection({
  form,
  updateField,
  priorityLabel,
  priorityOptions,
  ouvrirModal,
  t,
  isDark,
}) {
  return (
    <AdminFormSection title={t.sectionInfo} isDark={isDark}>
      <Text style={[styles.label, isDark ? styles.labelDark : null]}>
        {t.nomLivraison}
      </Text>

      <TextInput
        value={form.nomLivraison}
        onChangeText={(value) => updateField("nomLivraison", value)}
        placeholder={t.nomPlaceholder}
        placeholderTextColor="#94A3B8"
        style={[styles.input, isDark ? styles.inputDark : null]}
      />

      <Text style={[styles.label, isDark ? styles.labelDark : null]}>
        {t.destination}
      </Text>

      <TextInput
        value={form.destination}
        onChangeText={(value) => updateField("destination", value)}
        placeholder={t.destinationPlaceholder}
        placeholderTextColor="#94A3B8"
        style={[styles.input, isDark ? styles.inputDark : null]}
      />

      <View style={styles.row2}>
        <View style={styles.half}>
          <Text style={[styles.label, isDark ? styles.labelDark : null]}>
            {t.datePrevue}
          </Text>

          <TextInput
            value={form.datePrevueLivraison}
            onChangeText={(value) =>
              updateField("datePrevueLivraison", value)
            }
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#94A3B8"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="numbers-and-punctuation"
            style={[styles.input, isDark ? styles.inputDark : null]}
          />
        </View>

        <View style={styles.half}>
          <Text style={[styles.label, isDark ? styles.labelDark : null]}>
            {t.heurePrevue}
          </Text>

          <TextInput
            value={form.heurePrevueLivraison}
            onChangeText={(value) =>
              updateField("heurePrevueLivraison", value)
            }
            placeholder="HH:mm"
            placeholderTextColor="#94A3B8"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="numbers-and-punctuation"
            style={[styles.input, isDark ? styles.inputDark : null]}
          />
        </View>
      </View>

      <Text style={[styles.label, isDark ? styles.labelDark : null]}>
        {t.priorite}
      </Text>

      <AdminSelectButton
        value={priorityLabel}
        placeholder={t.selectPriority}
        onPress={() =>
          ouvrirModal(t.selectPriority, priorityOptions, (item) =>
            updateField("priorite", item.value)
          )
        }
        isDark={isDark}
      />

      <Text style={[styles.label, isDark ? styles.labelDark : null]}>
        {t.description}
      </Text>

      <TextInput
        value={form.description}
        onChangeText={(value) => updateField("description", value)}
        placeholder={t.descriptionPlaceholder}
        placeholderTextColor="#94A3B8"
        multiline
        style={[
          styles.input,
          styles.textArea,
          isDark ? styles.inputDark : null,
        ]}
      />
    </AdminFormSection>
  );
}

export default AdminCreateInfoSection;