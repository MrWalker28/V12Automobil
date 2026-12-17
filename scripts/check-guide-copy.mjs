import { readFileSync } from "node:fs";

const source = new URL("../content/buyers-guides.json", import.meta.url);
const guides = JSON.parse(readFileSync(source, "utf8"));

// Preserve official names, variant keys and URLs. Rephrase editorial copy
// instead of stripping punctuation from the rendered text.
function check(text, location) {
  if (/[\p{Dash}\u00ad]/u.test(text)) {
    console.error(`${location}: rewrite without hyphens or dashes.`);
    process.exitCode = 1;
  }
}

for (const { slug, intro, checks } of guides) {
  check(intro, `${slug} intro`);
  checks.forEach(({ question, answer }, index) => {
    check(question, `${slug} question ${index + 1}`);
    check(answer, `${slug} answer ${index + 1}`);
  });
}
