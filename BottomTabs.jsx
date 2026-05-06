import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTheme } from "../../hooks/useTheme";
import styles from "../../styles/bottomTabs.styles";

const tabConfig = {
  LivreurDashboard: {
    icon: "view-dashboard-outline",
    activeIcon: "view-dashboard",
  },

  MesLivraisons: {
    icon: "truck-delivery-outline",
    activeIcon: "truck-delivery",
  },

  LivreurHistorique: {
    icon: "history",
    activeIcon: "history",
  },

  Profil: {
    icon: "account-circle-outline",
    activeIcon: "account-circle",
  },
};

function BottomTabs({ state, descriptors, navigation }) {
  const { isDark } = useTheme();

  return (
    <View style={[styles.container, isDark ? styles.containerDark : null]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const options = descriptors[route.key]?.options || {};
        const config = tabConfig[route.name] || {};

        const label = options.tabBarLabel || options.title || route.name;

        const iconName = focused
          ? config.activeIcon || config.icon
          : config.icon || "circle-outline";

        function onPress() {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        }

        return (
          <TouchableOpacity
            key={route.key}
            style={[
              styles.item,
              focused ? styles.activeItem : null,
              focused && isDark ? styles.activeItemDark : null,
            ]}
            onPress={onPress}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.iconCircle,
                focused ? styles.activeIconCircle : null,
              ]}
            >
              <MaterialCommunityIcons
                name={iconName}
                size={22}
                color={focused ? "#FFFFFF" : isDark ? "#CBD5E1" : "#64748B"}
              />
            </View>

            <Text
              style={[
                styles.label,
                isDark ? styles.labelDark : null,
                focused ? styles.activeLabel : null,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default BottomTabs;