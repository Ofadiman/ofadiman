import { StyleSheet } from "@react-pdf/renderer";

export const colors = {
  ink: "#18181b",
  muted: "#52525c",
  accent: "#432dd7",
  accentSoft: "#eef2ff",
  rule: "#e0e7ff",
  linkUnderline: "#a3b3ff",
  white: "#ffffff",
} as const;

export const robotoSubsets = {
  Roboto: "latin",
  "Roboto Latin Extended": "latin-ext",
} as const;

export const sharedStyles = StyleSheet.create({
  rule: {
    flexGrow: 1,
    height: 0.75,
    backgroundColor: colors.rule,
  },
  link: {
    color: colors.ink,
    textDecorationColor: colors.linkUnderline,
    textDecoration: "underline",
  },
});
