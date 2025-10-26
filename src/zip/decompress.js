import { createReadStream, createWriteStream } from "fs";
import path from "path";
import { pipeline } from "stream/promises";
import { fileURLToPath } from "url";
import { createGunzip } from "zlib";

const decompress = async () => {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const fileToDecompressPath = path.join(baseDir, "files", "archive.gz");
  const fileDecompressedPath = path.join(baseDir,"files","fileToCompress.txt");

  const gunzip = createGunzip();

  const readableStream = createReadStream(fileToDecompressPath);
  const writableStream = createWriteStream(fileDecompressedPath);

  await pipeline(readableStream, gunzip, writableStream);
};

await decompress();
