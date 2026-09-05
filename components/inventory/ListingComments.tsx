"use client";

import { useState } from "react";

type Block =
  | { type: "stats"; items: { label: string; value: string }[] }
  | { type: "disclaimer"; text: string }
  | { type: "paragraph"; text: string };

// Free-text CMS field  dealers write plain paragraphs, occasionally a
// " | "-delimited "Label: value" quote summary line, and a "**"-prefixed
// small-print disclaimer paragraph (no markdown renderer on the other end,
// so those markers show up literally unless we parse for them here).
function isStatLine(text: string) {
  return (
    !text.includes("\n") &&
    text.includes(" | ") &&
    text.split(" | ").every((part) => part.includes(":"))
  );
}

function parseStatLine(text: string): { label: string; value: string }[] {
  return text.split(" | ").map((part) => {
    const [label, ...rest] = part.split(":");
    return { label: label.trim(), value: rest.join(":").trim() };
  });
}

// A single trailing "*" on a word (not "**") marks that word for italics,
// e.g. "three years*"  the asterisk itself isn't shown, just the emphasis.
function renderWithEmphasis(text: string) {
  const parts = text.split(/(\w[\w'-]*)\*(?!\*)/g);
  return parts.map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part));
}

function parseComments(raw: string): Block[] {
  const paragraphs = raw
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return paragraphs.map((paragraph) => {
    if (isStatLine(paragraph)) {
      return { type: "stats", items: parseStatLine(paragraph) };
    }
    if (paragraph.startsWith("**")) {
      return {
        type: "disclaimer",
        text: paragraph.replace(/\*\*/g, "").trim(),
      };
    }
    return { type: "paragraph", text: paragraph };
  });
}

const MAX_WORDS = 200;

function countWords(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// Stats boxes are short label/value summaries, not prose  always shown in
// full; only paragraph/disclaimer text counts toward the word budget.
function truncateBlocks(blocks: Block[], maxWords: number): Block[] {
  let used = 0;
  const result: Block[] = [];

  for (const block of blocks) {
    if (block.type === "stats") {
      result.push(block);
      continue;
    }

    if (used >= maxWords) break;

    const words = block.text.trim().split(/\s+/).filter(Boolean);
    const remaining = maxWords - used;

    if (words.length <= remaining) {
      result.push(block);
      used += words.length;
    } else {
      result.push({
        ...block,
        text: words.slice(0, remaining).join(" ") + "…",
      });
      used = maxWords;
      break;
    }
  }

  return result;
}

export default function ListingComments({ comments }: { comments: string }) {
  const [expanded, setExpanded] = useState(false);
  const blocks = parseComments(comments);

  const totalWords = blocks.reduce((sum, block) => {
    if (block.type === "paragraph" || block.type === "disclaimer") {
      return sum + countWords(block.text);
    }
    return sum;
  }, 0);

  const isTruncatable = totalWords > MAX_WORDS;
  const displayBlocks =
    isTruncatable && !expanded ? truncateBlocks(blocks, MAX_WORDS) : blocks;

  return (
    <div className="space-y-5">
      {displayBlocks.map((block, i) => {
        if (block.type === "stats") {
          return (
            <div
              key={i}
              className="flex flex-wrap gap-x-8 gap-y-4 rounded-lg border border-rosso/30 bg-rosso/5 p-5"
            >
              {block.items.map((item) => (
                <div key={item.label}>
                  <dt className="font-serif text-[11px] uppercase tracking-wide text-muted">
                    {item.label}
                  </dt>
                  <dd className="font-display text-lg text-bianco">
                    {item.value}
                  </dd>
                </div>
              ))}
            </div>
          );
        }

        if (block.type === "disclaimer") {
          return (
            <p
              key={i}
              className="border-t border-white/10 pt-5 font-serif text-xs leading-relaxed text-muted/70"
            >
              {block.text}
            </p>
          );
        }

        return (
          <p
            key={i}
            className="font-serif text-base leading-relaxed whitespace-pre-line text-bianco/85"
          >
            {renderWithEmphasis(block.text)}
          </p>
        );
      })}

      {isTruncatable && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="font-serif text-sm font-semibold text-rosso transition-colors hover:text-bianco"
        >
          {expanded ? "Read Less" : "Read More"}
        </button>
      )}
    </div>
  );
}
