import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type {
  Heading,
  Link,
  List,
  Paragraph,
  PhrasingContent,
  Root,
  Text,
} from "mdast";
import { format, resolveConfig } from "prettier";
import { remark } from "remark";
import { formatMonth } from "./formatMonth.ts";
import { resume, type Resume } from "./resume.ts";

const markdown = remark().data("settings", { bullet: "-" });

const text = (value: string): Text => ({ type: "text", value });
const link = (label: string, url: string): Link => ({
  type: "link",
  url,
  children: [text(label)],
});
const heading = (
  depth: Heading["depth"],
  ...children: PhrasingContent[]
): Heading => ({
  type: "heading",
  depth,
  children,
});
const paragraph = (...children: PhrasingContent[]): Paragraph => ({
  type: "paragraph",
  children,
});
const list = (items: PhrasingContent[][]): List => ({
  type: "list",
  ordered: false,
  spread: false,
  children: items.map((item) => ({
    type: "listItem",
    spread: false,
    children: [paragraph(...item)],
  })),
});

const buildDocument = (resume: Resume): Root => ({
  type: "root",
  children: [
    heading(1, text(`${resume.name} | ${resume.headline}`)),
    paragraph(text(resume.intro)),
    heading(2, text("Contact")),
    list(
      resume.contacts.map(({ label, text: name, url }) => [
        text(`${label}: `),
        link(name, url),
      ]),
    ),
    heading(2, text("How I orchestrate agents")),
    ...markdown.parse(resume.ai).children,
    heading(2, text("My Professional Experience")),
    ...resume.experience.flatMap(
      ({
        company,
        url,
        role,
        startDate,
        endDate,
        highlights,
        stack,
        patterns,
      }) => {
        const end = endDate ? formatMonth(endDate) : "present";
        const patternList = patterns?.length
          ? ` Patterns: ${patterns.join(", ")}.`
          : "";

        return [
          heading(3, link(company, url)),
          paragraph(
            { type: "strong", children: [text(role)] },
            text(` | ${formatMonth(startDate)} – ${end}`),
          ),
          ...markdown.parse(highlights).children,
          paragraph(text(`Stack: ${stack.join(", ")}.${patternList}`)),
        ];
      },
    ),
    heading(2, text("Talks")),
    list(
      resume.talks.map(({ title, url, description }) => [
        url ? link(title, url) : text(title),
        text(`: ${description}`),
      ]),
    ),
    heading(2, text("Languages")),
    list(
      resume.languages.map(({ name, proficiency }) => [
        text(`${name} (${proficiency})`),
      ]),
    ),
  ],
});

const filepath = fileURLToPath(new URL("../README.md", import.meta.url));
const options = await resolveConfig(filepath);
const readme = await format(markdown.stringify(buildDocument(resume)), {
  ...options,
  filepath,
});
await writeFile(filepath, readme);
