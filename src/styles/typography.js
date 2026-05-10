export const FONT_SIZE = {
  xs: 11,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 22,
  title: 27,
  hero: 30,
};

export const FONT_WEIGHT = {
  regular: "400",
  medium: "600",
  bold: "700",
  extraBold: "800",
  black: "900",
};

export const LINE_HEIGHT = {
  sm: 18,
  md: 21,
  lg: 24,
  xl: 30,
  title: 34,
};

export const TYPOGRAPHY = {
  screenTitle: {
    fontSize: FONT_SIZE.title,
    lineHeight: LINE_HEIGHT.title,
    fontWeight: FONT_WEIGHT.black,
  },

  sectionTitle: {
    fontSize: FONT_SIZE.xl,
    lineHeight: LINE_HEIGHT.xl,
    fontWeight: FONT_WEIGHT.black,
  },

  cardTitle: {
    fontSize: FONT_SIZE.lg,
    lineHeight: LINE_HEIGHT.lg,
    fontWeight: FONT_WEIGHT.black,
  },

  body: {
    fontSize: FONT_SIZE.md,
    lineHeight: LINE_HEIGHT.md,
    fontWeight: FONT_WEIGHT.medium,
  },

  caption: {
    fontSize: FONT_SIZE.sm,
    lineHeight: LINE_HEIGHT.sm,
    fontWeight: FONT_WEIGHT.bold,
  },

  button: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
  },
};

export default {
  FONT_SIZE,
  FONT_WEIGHT,
  LINE_HEIGHT,
  TYPOGRAPHY,
};