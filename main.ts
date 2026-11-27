import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, at most 200 characters, about the best meal
// I ever had. A mother's last lemper at 4 a.m., eaten on the bus while the
// village lights go out behind me — warm, sticky, and already gone.
const LINE =
  "My mother pressed the last lemper into my palm at 4 a.m., still warm from the steamer, sticky rice on my fingers, and I ate it on the bus as the village lights went out behind me.";

// Validation guard: the gate requires UTF-8 text of 1 to 200 characters,
// not only white space, exactly one sentence, no trailing newline.
// Any violation throws before anything is written, so a bad line can
// never ship as a silent invalid entry.
const codePoints = [...LINE];
if (codePoints.length < 1 || codePoints.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${codePoints.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line with no newline");
}
if (LINE.endsWith("\n") || LINE.endsWith("\r")) {
  throw new Error("entry must not end with a trailing newline");
}
if (!LINE.endsWith(".")) {
  throw new Error("entry must be one complete sentence ending with a period");
}
if (LINE.includes(". ")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
