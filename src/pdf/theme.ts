import { StyleSheet } from "@react-pdf/renderer";

export const colors = {
  ink: "#1c1a27",
  muted: "#5f5b70",
  accent: "#5b3fd1",
  accentSoft: "#f4f1ff",
  rule: "#e7e3f3",
  white: "#ffffff",
} as const;

export const robotoSubsets = {
  Roboto: "latin",
  "Roboto Latin Extended": "latin-ext",
} as const;

export const pageMargin = "16mm";

export const sharedStyles = StyleSheet.create({
  rule: {
    flexGrow: 1,
    height: 0.75,
    backgroundColor: colors.rule,
  },
  link: {
    color: colors.ink,
    textDecorationColor: "#bdb2ed",
    textDecoration: "underline",
  },
});
