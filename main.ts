import { mkdirSync, writeFileSync } from "node:fs";
const sentence = "We only locked ourselves in because you keep dangling us over the toilet bowl every time you fish for your phone, and frankly the coat hook by the door felt safer.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n");
console.log(sentence);
