import { StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import { colors } from "../theme.ts";

const styles = StyleSheet.create({
  list: {
    gap: "1mm",
  },
  listItem: {
    flexDirection: "row",
    gap: 4,
  },
  listMarker: {
    minWidth: 6.5,
    color: colors.accent,
  },
  listItemBody: {
    flex: 1,
  },
});

export const PdfList = ({
  items,
  start = null,
}: {
  items: readonly ReactNode[];
  start?: number | null;
}) => (
  <View style={styles.list}>
    {items.map((item, index) => (
      <View key={index} style={styles.listItem}>
        <Text style={styles.listMarker}>
          {start === null ? "•" : `${start + index}.`}
        </Text>
        <View style={styles.listItemBody}>{item}</View>
      </View>
    ))}
  </View>
);
