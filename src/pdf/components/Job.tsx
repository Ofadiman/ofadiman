import { Link, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { Resume } from "../../resume.ts";
import { colors } from "../theme.ts";
import { Markdown } from "./Markdown.tsx";

const styles = StyleSheet.create({
  job: {
    paddingLeft: "7mm",
  },
  jobSpacing: {
    paddingBottom: "6mm",
  },
  timeline: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: "1.05mm",
    width: "0.7mm",
    backgroundColor: colors.rule,
  },
  timelineStart: {
    top: "2.9mm",
  },
  timelineDotBorder: {
    position: "absolute",
    top: "0.7mm",
    left: "-0.8mm",
    width: "4.4mm",
    height: "4.4mm",
    borderRadius: "2.2mm",
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  timelineDot: {
    width: "2.6mm",
    height: "2.6mm",
    borderRadius: "1.3mm",
    backgroundColor: colors.accent,
  },
  jobHeading: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: "4mm",
  },
  company: {
    flexShrink: 1,
    color: colors.ink,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: -0.12,
    textDecoration: "none",
  },
  dates: {
    flexShrink: 0,
    color: colors.muted,
    fontSize: 8.75,
    fontFeatureSettings: ["tnum"],
  },
  role: {
    marginTop: "0.5mm",
    marginBottom: "2mm",
    color: colors.accent,
    fontSize: 9,
    fontWeight: 600,
  },
  stack: {
    marginTop: "2mm",
    color: colors.muted,
    fontSize: 8.75,
  },
});

const monthFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const formatMonth = (date: string) =>
  monthFormat.format(new Date(`${date}-01T00:00:00Z`));

export const Job = ({
  job,
  first,
  last,
}: {
  job: Resume["experience"][number];
  first: boolean;
  last: boolean;
}) => (
  <View style={last ? styles.job : [styles.job, styles.jobSpacing]}>
    <View
      style={first ? [styles.timeline, styles.timelineStart] : styles.timeline}
    />
    <View style={styles.timelineDotBorder}>
      <View style={styles.timelineDot} />
    </View>
    <View style={styles.jobHeading}>
      <Link src={job.url} style={styles.company}>
        {job.company}
      </Link>
      <Text style={styles.dates}>
        {formatMonth(job.startDate)} –{" "}
        {job.endDate ? formatMonth(job.endDate) : "present"}
      </Text>
    </View>
    <Text style={styles.role}>{job.role}</Text>
    <Markdown source={job.highlights} />
    <Text style={styles.stack}>
      {[
        `Stack: ${job.stack.join(", ")}.`,
        job.patterns?.length ? `Patterns: ${job.patterns.join(", ")}.` : "",
      ]
        .filter(Boolean)
        .join(" ")}
    </Text>
  </View>
);
