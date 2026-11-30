import { Link, StyleSheet, Text, View } from "@react-pdf/renderer";
import MarkdownIt, { type Token } from "markdown-it";
import type { ComponentProps, ReactNode } from "react";
import { colors, sharedStyles } from "../theme.ts";
import { PdfList } from "./PdfList.tsx";

const styles = StyleSheet.create({
  markdownBlocks: {
    gap: "2mm",
  },
  markdownQuote: {
    borderLeftWidth: 1.5,
    borderLeftColor: colors.rule,
    paddingLeft: "3mm",
  },
  strong: {
    fontWeight: 700,
  },
  emphasis: {
    fontStyle: "italic",
  },
  code: {
    fontWeight: 600,
  },
  strikethrough: {
    textDecoration: "line-through",
  },
});

const markdown = new MarkdownIt({ typographer: true });

type MarkdownNode = {
  token: Token;
  children: MarkdownNode[];
};

const toTree = (tokens: readonly Token[]): MarkdownNode[] => {
  const root: MarkdownNode[] = [];
  const parents = [root];

  for (const token of tokens) {
    if (token.nesting === -1) {
      parents.pop();
      continue;
    }

    const node: MarkdownNode = { token, children: [] };
    parents.at(-1)?.push(node);
    if (token.nesting === 1) {
      parents.push(node.children);
    }
  }

  return root;
};

const inlineStyles = new Map<string, ComponentProps<typeof View>["style"]>([
  ["strong_open", styles.strong],
  ["em_open", styles.emphasis],
  ["s_open", styles.strikethrough],
]);

const renderInline = (nodes: readonly MarkdownNode[]): ReactNode[] =>
  nodes.map(({ token, children }, index) => {
    const style = inlineStyles.get(token.type);
    if (style) {
      return (
        <Text key={index} style={style}>
          {renderInline(children)}
        </Text>
      );
    }

    switch (token.type) {
      case "code_inline":
        return (
          <Text key={index} style={styles.code}>
            {token.content}
          </Text>
        );
      case "softbreak":
        return " ";
      case "hardbreak":
        return "\n";
      case "link_open":
        return (
          <Link
            key={index}
            src={String(token.attrGet("href") ?? "")}
            style={sharedStyles.link}
          >
            {renderInline(children)}
          </Link>
        );
      default:
        return token.content;
    }
  });

const renderBlocks = (nodes: readonly MarkdownNode[]): ReactNode[] =>
  nodes.map(({ token, children }, index) => {
    switch (token.type) {
      case "bullet_list_open":
      case "ordered_list_open":
        return (
          <PdfList
            key={index}
            start={
              token.type === "ordered_list_open"
                ? Number(token.attrGet("start") ?? 1)
                : null
            }
            items={children.map((item) => (
              <View style={styles.markdownBlocks}>
                {renderBlocks(item.children)}
              </View>
            ))}
          />
        );
      case "inline":
        return (
          <Text key={index}>{renderInline(toTree(token.children ?? []))}</Text>
        );
      case "heading_open":
        return (
          <View key={index} style={styles.strong}>
            {renderBlocks(children)}
          </View>
        );
      case "blockquote_open":
        return (
          <View
            key={index}
            style={[styles.markdownBlocks, styles.markdownQuote]}
          >
            {renderBlocks(children)}
          </View>
        );
      case "hr":
        return <View key={index} style={sharedStyles.rule} />;
      case "fence":
      case "code_block":
        return (
          <Text key={index} style={styles.code}>
            {token.content.trimEnd()}
          </Text>
        );
      default:
        return <View key={index}>{renderBlocks(children)}</View>;
    }
  });

export const Markdown = ({ source }: { source: string }) => (
  <View style={styles.markdownBlocks}>
    {renderBlocks(toTree(markdown.parse(source, {})))}
  </View>
);
