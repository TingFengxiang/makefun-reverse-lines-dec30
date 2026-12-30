const { mkdirSync, readdirSync, readFileSync, writeFileSync } = require("node:fs");

const INPUT_SUFFIX = ".in";

function reverseLines(text) {
  if (text.length === 0) return "";

  // Keep CR and any leading BOM in the line they belong to.
  const body = text.endsWith("\n") ? text.slice(0, -1) : text;
  return body.split("\n").reverse().join("\n") + "\n";
}

function resolvePaths() {
  const argument = process.argv[2];
  if (argument !== undefined) {
    return { inputPath: argument, outputPath: undefined };
  }

  const entries = readdirSync("/input", { withFileTypes: true });
  const input = entries.find(entry =>
    entry.isFile() && entry.name.endsWith(INPUT_SUFFIX)
  );
  if (input === undefined) throw new Error("Missing .in file in /input");

  const id = input.name.slice(0, -INPUT_SUFFIX.length);
  return { inputPath: `/input/${input.name}`, outputPath: `/output/${id}.out` };
}

const { inputPath, outputPath } = resolvePaths();
const answer = reverseLines(readFileSync(inputPath, "utf8"));

if (outputPath === undefined) {
  process.stdout.write(answer);
} else {
  mkdirSync("/output", { recursive: true });
  writeFileSync(outputPath, answer);
}
