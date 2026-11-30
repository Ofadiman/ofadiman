import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import type { Resume as ResumeData } from "../../resume.ts";
import { colors, pageMargin, robotoSubsets, sharedStyles } from "../theme.ts";
import { Header } from "./Header.tsx";
import { Job } from "./Job.tsx";
import { Markdown } from "./Markdown.tsx";
import { PdfList } from "./PdfList.tsx";
import { Section } from "./Section.tsx";

const styles = StyleSheet.create({
  page: {
    color: colors.ink,
    fontFamily: Object.keys(robotoSubsets),
    fontSize: 9.5,
    lineHeight: 1.55,
  },
  main: {
    paddingTop: "10mm",
    paddingHorizontal: pageMargin,
    paddingBottom: "15mm",
    gap: "8mm",
  },
});

export const Resume = ({ resume }: { resume: ResumeData }) => (
  <Document title={`${resume.name} | ${resume.headline}`} language="en">
    <Page size={{ width: "210mm" }} style={styles.page}>
      <Header resume={resume} />
      <View style={styles.main}>
        <Section title="Working with AI agents">
          <Markdown source={resume.ai} />
        </Section>
        <Section title="My professional experience">
          {resume.experience.map((job, index) => (
            <Job
              key={`${job.company}-${job.startDate}`}
              job={job}
              first={index === 0}
              last={index === resume.experience.length - 1}
            />
          ))}
        </Section>
        <Section title="Talks">
          <PdfList
            items={resume.talks.map(({ title, url, description }) => (
              <Text>
                {url ? (
                  <Link src={url} style={sharedStyles.link}>
                    {title}
                  </Link>
                ) : (
                  title
                )}
                {`: ${description}`}
              </Text>
            ))}
          />
        </Section>
        <Section title="Languages">
          <Text>
            {resume.languages
              .map(({ name, proficiency }) => `${name} (${proficiency})`)
              .join(", ")}
            .
          </Text>
        </Section>
      </View>
    </Page>
  </Document>
);
