import { randomUUID } from "node:crypto";
import { mkdir, rename, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { Font, renderToFile } from "@react-pdf/renderer";
import { createElement, type JSX } from "react";
import { ResumeDocument } from "./components/ResumeDocument.tsx";
import { robotoSubsets } from "./theme.ts";
import { resume } from "../resume.ts";

const outputDirectory = new URL("../../dist/", import.meta.url);
const output = new URL("resume.pdf", outputDirectory);
const temporaryOutput = new URL(`.resume-${randomUUID()}.pdf`, outputDirectory);

for (const [family, subset] of Object.entries(robotoSubsets)) {
  Font.register({
    family,
    fonts: [400, 600, 700, 800].flatMap((fontWeight) =>
      (["normal", "italic"] as const).map((fontStyle) => ({
        src: fileURLToPath(
          import.meta.resolve(
            `@fontsource/roboto/files/roboto-${subset}-${fontWeight}-${fontStyle}.woff`,
          ),
        ),
        fontWeight,
        fontStyle,
      })),
    ),
  });
}
Font.registerHyphenationCallback((word) => [word]);

await mkdir(outputDirectory, { recursive: true });
try {
  const document: JSX.Element = createElement(ResumeDocument, { resume });
  await renderToFile(document, fileURLToPath(temporaryOutput));
  await rename(temporaryOutput, output);
} finally {
  await rm(temporaryOutput, { force: true });
}
console.log(`Wrote ${fileURLToPath(output)}`);
