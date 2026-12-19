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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
