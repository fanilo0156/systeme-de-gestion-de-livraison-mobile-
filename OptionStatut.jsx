import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/updateStatut.styles";

function OptionStatut({
  value,
  selectedValue,
  title,
  description,
  icon,
  color,
  bg,
  isDark,
  onPress,
}) {
  const selected = selectedValue === value;

  return (
    <TouchableOpacity
      style={[
        styles.statusOption,
        isDark ? styles.statusOptionDark : null,
        selected ? styles.statusOptionActive : null,
        selected && isDark ? styles.statusOptionActiveDark : null,
      ]}
      onPress={() => onPress(value)}
      activeOpacity={0.82}
    >
      <View
        style={[
          styles.radioOuter,
          selected ? styles.radioOuterActive : null,
        ]}
      >
        {selected ? <View style={styles.radioInner} /> : null}
      </View>

      <View style={[styles.statusIconBox, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={28} color={color} />
      </View>

      <View style={styles.statusContent}>
        <Text style={[styles.statusTitle, { color }]}>{title}</Text>
        <Text
          style={[
            styles.statusDescription,
            isDark ? styles.statusDescriptionDark : null,
          ]}
        >
          {description}
        </Text>
      </View>

      {selected ? (
        <MaterialCommunityIcons
          name="check-circle"
          size={23}
          color="#16A34A"
          style={styles.selectedCheck}
        />
      ) : null}
    </TouchableOpacity>
  );
}

export default OptionStatut;