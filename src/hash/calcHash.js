import { createHash } from "crypto";
import { createReadStream } from "fs";
import path from "path";
import { pipeline } from "stream/promises";
import { fileURLToPath } from "url";

const calculateHash = async () => {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const filePath = path.join(baseDir, "files", "fileToCalculateHashFor.txt");

  const hash = createHash("sha256");
  const fileStream = createReadStream(filePath);

  await pipeline(fileStream, hash);

  console.log(hash.digest("hex"));
};

await calculateHash();
