import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  safeAreaDark: {
    backgroundColor: COLORS.backgroundDark,
  },

  scrollView: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollViewDark: {
    backgroundColor: COLORS.backgroundDark,
  },

  scrollContent: {
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: 10,
    paddingBottom: 26,
  },

  content: {
    flex: 1,
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: 10,
    paddingBottom: 26,
    backgroundColor: COLORS.background,
  },

  contentDark: {
    backgroundColor: COLORS.backgroundDark,
  },
});

export default styles;