import { createWriteStream } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const write = async () => {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const fileToWritePath = path.join(baseDir, "files", "fileToWrite.txt");
  process.stdin.pipe(createWriteStream(fileToWritePath, { encoding: "utf-8" }));
};

await write();
