import { StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import { colors, sharedStyles } from "../theme.ts";

const styles = StyleSheet.create({
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: "4mm",
    marginBottom: "4mm",
  },
  sectionTitle: {
    color: colors.accent,
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: 1.08,
    textTransform: "uppercase",
  },
  sectionRule: {
    position: "relative",
    top: -2.2,
  },
});

export const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <View>
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={[sharedStyles.rule, styles.sectionRule]} />
    </View>
    {children}
  </View>
);
