import {
  Defs,
  LinearGradient,
  Link,
  Rect,
  Stop,
  StyleSheet,
  Svg,
  Text,
  View,
} from "@react-pdf/renderer";
import type { Resume } from "../../resume.ts";
import { colors, pageMargin } from "../theme.ts";

const styles = StyleSheet.create({
  header: {
    paddingTop: "15mm",
    paddingHorizontal: pageMargin,
    paddingBottom: "9mm",
    borderBottomWidth: 0.75,
    borderBottomColor: colors.rule,
  },
  headerBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  name: {
    fontSize: 25,
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: -0.625,
  },
  headline: {
    marginTop: "1.5mm",
    color: colors.accent,
    fontSize: 13,
    fontWeight: 600,
    lineHeight: 1.1,
    letterSpacing: -0.065,
  },
  contacts: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 13.5,
    rowGap: 1.5,
    marginTop: "3mm",
  },
  contact: {
    color: colors.muted,
    fontSize: 9,
  },
  contactLink: {
    color: colors.accent,
    fontWeight: 600,
    textDecoration: "none",
  },
  intro: {
    maxWidth: "160mm",
    marginTop: "6mm",
    fontSize: 10.5,
    lineHeight: 1.5,
  },
});

export const Header = ({ resume }: { resume: Resume }) => (
  <View style={styles.header}>
    <Svg
      style={styles.headerBackground}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <Defs>
        <LinearGradient id="header" x1="44%" y1="0%" x2="56%" y2="100%">
          <Stop offset="0%" stopColor={colors.accentSoft} />
          <Stop offset="75%" stopColor={colors.white} />
          <Stop offset="100%" stopColor={colors.white} />
        </LinearGradient>
      </Defs>
      <Rect width={100} height={100} fill="url(#header)" />
    </Svg>
    <Text style={styles.name}>{resume.name}</Text>
    <Text style={styles.headline}>{resume.headline}</Text>
    <View style={styles.contacts}>
      {resume.contacts.map(({ label, text, url }) => (
        <Text key={url} style={styles.contact}>
          {`${label}: `}
          <Link src={url} style={styles.contactLink}>
            {text}
          </Link>
        </Text>
      ))}
    </View>
    <Text style={styles.intro}>{resume.intro}</Text>
  </View>
);
