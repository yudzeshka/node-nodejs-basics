import { createReadStream } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const read = async () => {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const fileToReadPath = path.join(baseDir, "files", "fileToRead.txt");
  const stream = createReadStream(fileToReadPath, { encoding: "utf-8" });
  stream.pipe(process.stdout);
};

await read();
