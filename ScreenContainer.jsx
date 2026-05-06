import { RefreshControl, SafeAreaView, ScrollView, View } from "react-native";

import { useTheme } from "../../hooks/useTheme";
import styles from "../../styles/screenContainer.styles";

function ScreenContainer({
  children,
  scroll = true,
  refreshing = false,
  onRefresh,
  contentContainerStyle,
  style,
}) {
  const { isDark } = useTheme();

  if (!scroll) {
    return (
      <SafeAreaView
        style={[styles.safeArea, isDark ? styles.safeAreaDark : null, style]}
      >
        <View style={[styles.content, isDark ? styles.contentDark : null]}>
          {children}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, isDark ? styles.safeAreaDark : null, style]}
    >
      <ScrollView
        style={[styles.scrollView, isDark ? styles.scrollViewDark : null]}
        contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#3B82F6"
              colors={["#3B82F6"]}
            />
          ) : undefined
        }
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export default ScreenContainer;