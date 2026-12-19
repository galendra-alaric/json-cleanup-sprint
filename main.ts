// Writes the entry text: a Node.js 22 program that reads a JSON array of
// records from stdin, keeps the first record for each id, sorts the
// survivors by ascending numeric id, and writes them to stdout with every
// field preserved. The judge weighs this program text alone.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// Keep the first record per id, then sort by ascending numeric id.
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  input += chunk;
});
process.stdin.on("end", () => {
  const records = JSON.parse(input);
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) {
      firstById.set(record.id, record);
    }
  }
  const cleaned = [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  );
  process.stdout.write(JSON.stringify(cleaned));
});
`;

// The gate takes UTF-8 text of 1 to 1000 characters; refuse to ship
// a program text that would fail it instead of failing silently.
if (program.length < 1 || program.length > 1000) {
  throw new Error(`entry text is ${program.length} characters, outside 1..1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
